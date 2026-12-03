/**
 * BuildStack Frontend API Client
 *
 * Provides a centralized HTTP fetch wrapper that communicates with the Express backend.
 *
 * Security & Design Rules:
 * - Uses NEXT_PUBLIC_API_URL with http://localhost:5000 as fallback.
 * - Obtains Firebase ID tokens on demand via the client Firebase Auth SDK.
 * - NEVER stores authentication tokens in localStorage or sessionStorage.
 * - Attaches tokens as `Authorization: Bearer <token>` on protected endpoints.
 * - Handles JSON and text error responses gracefully with clear error messages.
 * - Contains NO server secrets or Firebase Admin SDK references.
 */

import { auth } from "./firebase";

const IS_PRODUCTION = process.env.NODE_ENV === "production";
const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || "";

export const API_BASE_URL = RAW_API_URL || (IS_PRODUCTION ? "" : "http://localhost:5000");

export const DEFAULT_REQUEST_TIMEOUT_MS = 45000;

/**
 * Obtain a fresh Firebase ID token directly from the in-memory Firebase auth state.
 * Returns null if no user is currently authenticated.
 *
 * @param {boolean} [forceRefresh=false] - force token refresh
 * @returns {Promise<string|null>}
 */
export async function getAuthToken(forceRefresh = false) {
  try {
    if (typeof auth.authStateReady === "function") {
      await auth.authStateReady();
    }
    if (!auth.currentUser) return null;
    return await auth.currentUser.getIdToken(forceRefresh);
  } catch (err) {
    if (err?.code === "auth/network-request-failed") {
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (!auth.currentUser) return null;
      try {
        return await auth.currentUser.getIdToken(forceRefresh);
      } catch (retryErr) {
        console.warn(
          "[API] Transient Firebase network error retrieving ID token:",
          retryErr?.code || retryErr?.message
        );
        const netErr = new Error(
          "Temporary network error verifying your session. Please check your connection and try again."
        );
        netErr.isNetworkError = true;
        netErr.code = retryErr?.code || "auth/network-request-failed";
        throw netErr;
      }
    }
    console.error("[API] Failed to retrieve Firebase ID token:", err);
    return null;
  }
}

/**
 * Base fetch utility with automatic token injection and structured error handling.
 *
 * @param {string} endpoint - API path (e.g. "/api/users/sync") or full URL
 * @param {Object} [options={}] - Fetch configuration options
 * @param {boolean} [options.requiresAuth=true] - Whether to attach the Authorization header
 * @param {string} [options.token] - Optional explicit ID token (e.g. immediately after signup/login)
 * @param {Object} [options.headers] - Additional HTTP headers
 * @param {any} [options.body] - Request body (plain objects are automatically JSON serialized)
 * @returns {Promise<any>}
 */
export async function apiFetch(endpoint, options = {}) {
  const {
    requiresAuth = true,
    token: explicitToken,
    headers = {},
    body,
    timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
    signal: callerSignal,
    ...fetchOptions
  } = options;

  const isAbsoluteUrl =
    endpoint.startsWith("http://") || endpoint.startsWith("https://");

  if (!isAbsoluteUrl && !API_BASE_URL) {
    const configErr = new Error(
      "Backend API URL is not configured. Set NEXT_PUBLIC_API_URL in your deployment environment."
    );
    configErr.isConfigError = true;
    throw configErr;
  }

  const url = isAbsoluteUrl
    ? endpoint
    : `${API_BASE_URL.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`;

  const requestHeaders = {
    ...headers,
  };

  // Determine token to attach
  let token = explicitToken;
  if (!token && requiresAuth) {
    token = await getAuthToken();
  }

  if (token) {
    requestHeaders["Authorization"] = `Bearer ${token}`;
  } else if (requiresAuth) {
    const authErr = new Error("Authentication required. Please sign in to continue.");
    authErr.status = 401;
    authErr.isAuthError = true;
    throw authErr;
  }

  // Handle JSON serialization for plain object bodies
  let requestBody = body;
  if (
    body &&
    typeof body === "object" &&
    !(body instanceof FormData) &&
    !(body instanceof Blob) &&
    !(body instanceof URLSearchParams)
  ) {
    requestHeaders["Content-Type"] =
      requestHeaders["Content-Type"] || "application/json";
    requestBody = JSON.stringify(body);
  }

  const executeFetch = async (headersToSend) => {
    const controller = new AbortController();
    let timedOut = false;

    const onCallerAbort = () => {
      controller.abort();
    };

    if (callerSignal) {
      if (callerSignal.aborted) {
        controller.abort();
      } else {
        callerSignal.addEventListener("abort", onCallerAbort, { once: true });
      }
    }

    const effectiveTimeout =
      typeof timeoutMs === "number" && timeoutMs > 0 ? timeoutMs : 0;
    const timeoutId = effectiveTimeout
      ? setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, effectiveTimeout)
      : null;

    try {
      return await fetch(url, {
        ...fetchOptions,
        headers: headersToSend,
        body: requestBody,
        signal: controller.signal,
      });
    } catch (networkErr) {
      if (timedOut) {
        const timeoutErr = new Error(
          "Request timed out while waiting for the server. If the backend was waking up from idle, please try again."
        );
        timeoutErr.isTimeoutError = true;
        timeoutErr.original = networkErr;
        throw timeoutErr;
      }

      if (networkErr?.name === "AbortError" && callerSignal?.aborted) {
        throw networkErr;
      }

      const errorMessage = networkErr?.message || String(networkErr) || "Unknown network error";
      console.error(
        `[API] Network request failed — ${fetchOptions.method || "GET"} ${url} — ${errorMessage}`
      );

      const err = new Error(
        `Unable to connect to backend server at ${API_BASE_URL}. Please ensure the server is running.`
      );
      err.original = networkErr;
      err.isNetworkError = true;
      throw err;
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (callerSignal) {
        callerSignal.removeEventListener("abort", onCallerAbort);
      }
    }
  };

  let response = await executeFetch(requestHeaders);

  // Controlled single retry on 401 using a force-refreshed Firebase ID token
  if (
    response.status === 401 &&
    requiresAuth &&
    !explicitToken &&
    auth.currentUser
  ) {
    const refreshedToken = await getAuthToken(true);
    if (refreshedToken) {
      const retryHeaders = {
        ...requestHeaders,
        Authorization: `Bearer ${refreshedToken}`,
      };
      response = await executeFetch(retryHeaders);
    }
  }

  const contentType = response.headers.get("content-type");
  const isJson = contentType && contentType.includes("application/json");
  let data;
  try {
    data = isJson ? await response.json() : await response.text();
  } catch (parseErr) {
    console.error("[API] Failed to parse response body:", parseErr?.message);
    data = null;
  }

  if (!response.ok) {
    const message =
      (isJson && data?.message) ||
      (typeof data === "string" && data.length < 200 ? data : null) ||
      response.statusText ||
      `Request failed with status ${response.status}`;

    console.warn("[API] HTTP error response:", {
      url,
      status: response.status,
      message,
    });

    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    error.isHttpError = true;
    throw error;
  }

  return data;
}

/**
 * Synchronize the authenticated Firebase user with MongoDB Atlas.
 * Calls POST /api/users/sync with the user's Firebase ID token.
 *
 * @param {Object} [payload={}] - Optional user attributes, e.g. { displayName: "..." }
 * @param {string} [token] - Optional explicit ID token
 * @returns {Promise<{ success: boolean, user: Object }>}
 */
export async function syncUserWithBackend(payload = {}, token = null) {
  return await apiFetch("/api/users/sync", {
    method: "POST",
    token,
    requiresAuth: true,
    body: payload,
  });
}

/**
 * Retrieve the current authenticated user's MongoDB profile.
 * Calls GET /api/users/me.
 *
 * @param {string} [token] - Optional explicit ID token
 * @returns {Promise<{ success: boolean, user: Object }>}
 */
export async function getCurrentUserProfile(token = null) {
  return await apiFetch("/api/users/me", {
    method: "GET",
    token,
    requiresAuth: true,
  });
}

/**
 * Update the authenticated user's MongoDB profile.
 * Calls PUT /api/users/me with only the allowed fields.
 *
 * Allowed fields: name, role, bio, location, avatar, skills, links
 * Any other key is silently stripped by the server.
 *
 * @param {Object} payload - Profile fields to update
 * @param {string} [token] - Optional explicit ID token
 * @returns {Promise<{ success: boolean, user: Object }>}
 */
export async function updateUserProfile(payload = {}, token = null) {
  return await apiFetch("/api/users/me", {
    method: "PUT",
    token,
    requiresAuth: true,
    body: payload,
  });
}

export async function deleteCurrentUserAccount(token = null) {
  return await apiFetch("/api/users/me", {
    method: "DELETE",
    token,
    requiresAuth: true,
  });
}

/**
 * Retrieve the current authenticated user's dashboard statistics and progress.
 * Calls GET /api/users/me/dashboard.
 *
 * @param {string} [token] - Optional explicit ID token
 * @returns {Promise<{ success: boolean, dashboard: Object }>}
 */
export async function getDashboardStats(token = null) {
  return await apiFetch("/api/users/me/dashboard", {
    method: "GET",
    token,
    requiresAuth: true,
  });
}

// ── Roadmaps ──────────────────────────────────────────────────────────────────

export async function getMyRoadmaps(token = null) {
  return await apiFetch("/api/roadmaps/my", { method: "GET", token, requiresAuth: true });
}

export async function enrollRoadmap(roadmapId, payload = {}, token = null) {
  return await apiFetch(`/api/roadmaps/${roadmapId}/enroll`, {
    method: "POST",
    body: payload,
    token,
    requiresAuth: true,
  });
}

export async function unenrollRoadmap(roadmapId, token = null) {
  return await apiFetch(`/api/roadmaps/${roadmapId}/enroll`, {
    method: "DELETE",
    token,
    requiresAuth: true,
  });
}

export async function toggleLesson(roadmapId, lessonId, payload = {}, token = null) {
  return await apiFetch(`/api/roadmaps/${roadmapId}/lessons/${lessonId}/toggle`, {
    method: "POST",
    body: payload,
    token,
    requiresAuth: true,
  });
}

// ── Bookmarks ─────────────────────────────────────────────────────────────────

export async function getBookmarks(token = null) {
  return await apiFetch("/api/users/bookmarks", { method: "GET", token, requiresAuth: true });
}

export async function addBookmark(payload = {}, token = null) {
  return await apiFetch("/api/users/bookmarks", {
    method: "POST",
    body: payload,
    token,
    requiresAuth: true,
  });
}

export async function removeBookmark(bookmarkId, token = null) {
  return await apiFetch(`/api/users/bookmarks/${bookmarkId}`, {
    method: "DELETE",
    token,
    requiresAuth: true,
  });
}

// ── Notes ─────────────────────────────────────────────────────────────────────

export async function getNotes(params = {}, token = null) {
  const query = new URLSearchParams(params).toString();
  const endpoint = query ? `/api/notes?${query}` : "/api/notes";
  return await apiFetch(endpoint, { method: "GET", token, requiresAuth: true });
}

export async function getNoteById(noteId, token = null) {
  return await apiFetch(`/api/notes/${noteId}`, { method: "GET", token, requiresAuth: true });
}

export async function createNote(payload = {}, token = null) {
  return await apiFetch("/api/notes", {
    method: "POST",
    body: payload,
    token,
    requiresAuth: true,
  });
}

export async function updateNote(noteId, payload = {}, token = null) {
  return await apiFetch(`/api/notes/${noteId}`, {
    method: "PUT",
    body: payload,
    token,
    requiresAuth: true,
  });
}

export async function deleteNote(noteId, token = null) {
  return await apiFetch(`/api/notes/${noteId}`, {
    method: "DELETE",
    token,
    requiresAuth: true,
  });
}

// ── Quizzes ───────────────────────────────────────────────────────────────────

export async function getQuizCounts(params = {}) {
  const query = new URLSearchParams(params).toString();
  const endpoint = query ? `/api/quizzes/counts?${query}` : "/api/quizzes/counts";
  return await apiFetch(endpoint, { method: "GET", requiresAuth: false });
}

export async function getQuizzes(params = {}, token = null) {
  const query = new URLSearchParams(params).toString();
  const endpoint = query ? `/api/quizzes?${query}` : "/api/quizzes";
  return await apiFetch(endpoint, { method: "GET", token, requiresAuth: true });
}

export async function getQuizById(quizId, token = null) {
  return await apiFetch(`/api/quizzes/${quizId}`, { method: "GET", token, requiresAuth: true });
}

export async function submitQuiz(quizId, answers = [], token = null) {
  return await apiFetch(`/api/quizzes/${quizId}/submit`, {
    method: "POST",
    body: { answers },
    token,
    requiresAuth: true,
  });
}

export async function getQuizAttempts(quizId, token = null) {
  return await apiFetch(`/api/quizzes/${quizId}/attempts`, {
    method: "GET",
    token,
    requiresAuth: true,
  });
}

// ── Practice ──────────────────────────────────────────────────────────────────

export async function getPracticeCounts(params = {}) {
  const query = new URLSearchParams(params).toString();
  const endpoint = query ? `/api/practice/counts?${query}` : "/api/practice/counts";
  return await apiFetch(endpoint, { method: "GET", requiresAuth: false });
}

export async function getPracticeQuestions(params = {}, token = null) {
  const query = new URLSearchParams(params).toString();
  const endpoint = query ? `/api/practice?${query}` : "/api/practice";
  return await apiFetch(endpoint, { method: "GET", token, requiresAuth: true });
}

export async function getPracticeQuestionById(questionId, token = null) {
  return await apiFetch(`/api/practice/${questionId}`, {
    method: "GET",
    token,
    requiresAuth: true,
  });
}

export async function submitPracticeAnswer(questionId, answer, token = null) {
  return await apiFetch(`/api/practice/${questionId}/submit`, {
    method: "POST",
    body: { answer },
    token,
    requiresAuth: true,
  });
}

export async function getPracticeHistory(token = null) {
  return await apiFetch("/api/practice/my/history", {
    method: "GET",
    token,
    requiresAuth: true,
  });
}

// ── Notifications ─────────────────────────────────────────────────────────────

export async function getNotifications(token = null, options = {}) {
  return await apiFetch("/api/notifications", {
    method: "GET",
    token,
    requiresAuth: true,
    ...options,
  });
}

export async function markNotificationAsRead(notificationId, token = null) {
  return await apiFetch(`/api/notifications/${notificationId}/read`, {
    method: "PATCH",
    token,
    requiresAuth: true,
  });
}

export async function markAllNotificationsAsRead(token = null) {
  return await apiFetch("/api/notifications/read-all", {
    method: "PATCH",
    token,
    requiresAuth: true,
  });
}

export async function deleteNotification(notificationId, token = null) {
  return await apiFetch(`/api/notifications/${notificationId}`, {
    method: "DELETE",
    token,
    requiresAuth: true,
  });
}

const api = {
  apiFetch,
  getAuthToken,
  syncUserWithBackend,
  getCurrentUserProfile,
  updateUserProfile,
  deleteCurrentUserAccount,
  getDashboardStats,
  getMyRoadmaps,
  enrollRoadmap,
  unenrollRoadmap,
  toggleLesson,
  getBookmarks,
  addBookmark,
  removeBookmark,
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  getQuizCounts,
  getQuizzes,
  getQuizById,
  submitQuiz,
  getQuizAttempts,
  getPracticeCounts,
  getPracticeQuestions,
  getPracticeQuestionById,
  submitPracticeAnswer,
  getPracticeHistory,
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
};

export default api;

