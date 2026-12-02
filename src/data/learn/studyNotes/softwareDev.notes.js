export const softwareDevStudyNotes = [
  // ── C (3) ─────────────────────────────────────────────────────────────────
  {
    id: "c-types-control-flow",
    skillSlug: "c",
    title: "C Data Types, Functions & Compilation",
    explanation:
      "C is a compiled procedural language that gives direct control over memory layout and CPU instructions. Every variable has a fixed static type whose byte size determines its value range.",
    keyConcepts: [
      "Primitive types: int, char, float, double, size_t",
      "Compile-time preprocessing (#include, #define) and linking",
      "Functions pass arguments by value unless a pointer is passed",
      "Check sizeof(type) rather than assuming fixed byte widths across platforms",
    ],
    syntaxOrFormulas: {
      label: "Minimal C Program",
      language: "c",
      code: `#include <stdio.h>

int add(int a, int b) {
  return a + b;
}

int main(void) {
  printf("Sum = %d\\n", add(3, 4));
  return 0;
}`,
    },
    example: {
      title: "Passing Array Length Explicitly",
      language: "c",
      code: `int sum_array(const int arr[], size_t len) {
  int total = 0;
  for (size_t i = 0; i < len; i++) {
    total += arr[i];
  }
  return total;
}`,
      explanation:
        "Arrays decay to pointers when passed to functions in C, so passing size_t len explicitly prevents out-of-bounds reads.",
    },
    commonMistakes: [
      "Forgetting the null terminator '\\0' when allocating character buffers for strings.",
      "Using = (assignment) instead of == (comparison) inside if conditions.",
    ],
    keyTakeaways: [
      "Compile with warnings enabled (-Wall -Wextra) to catch type and bounds bugs early.",
      "Always pass buffer sizes alongside array pointers.",
    ],
  },
  {
    id: "c-pointers-memory",
    skillSlug: "c",
    title: "Pointers, Addresses & Dynamic Memory",
    explanation:
      "A pointer stores the memory address of another variable. Mastering pointers and manual heap allocation (malloc/calloc/free) is essential for understanding how arrays, strings, and data structures work under the hood.",
    keyConcepts: [
      "& operator gets a variable's address; * operator dereferences a pointer",
      "Stack memory is automatically freed on return; heap memory persists until free()",
      "Always check if malloc() returns NULL before dereferencing",
      "Set pointers to NULL after free() to avoid dangling pointer bugs",
    ],
    syntaxOrFormulas: {
      label: "Pointer & Heap Allocation",
      language: "c",
      code: `int *buf = malloc(5 * sizeof(int));
if (buf == NULL) return 1;
buf[0] = 42;
free(buf);
buf = NULL;`,
    },
    example: {
      title: "Swapping Two Integers via Pointers",
      language: "c",
      code: `void swap(int *a, int *b) {
  int tmp = *a;
  *a = *b;
  *b = tmp;
}`,
      explanation:
        "Passing &x and &y lets swap() modify the caller's variables directly through their memory addresses.",
    },
    commonMistakes: [
      "Forgetting to call free() on heap allocations (memory leak) or calling free() twice.",
      "Returning a pointer to a local stack variable that disappears when the function exits.",
    ],
    keyTakeaways: [
      "Every malloc/calloc must have a matching free.",
      "Never dereference NULL or uninitialized pointers.",
    ],
  },
  {
    id: "c-structs-file-io",
    skillSlug: "c",
    title: "Structs, Typedef & File I/O",
    explanation:
      "Structs group related variables under one composite type, forming the building block for linked lists, trees, and file records in C.",
    keyConcepts: [
      "Access struct fields with . on values and -> on struct pointers",
      "typedef creates concise aliases for struct types",
      "FILE * streams: fopen(), fprintf()/fgets(), and fclose()",
      "Always check fopen() for NULL before reading or writing",
    ],
    syntaxOrFormulas: {
      label: "Struct Definition & Pointer Access",
      language: "c",
      code: `typedef struct {
  int id;
  double score;
} Attempt;

void print_attempt(const Attempt *a) {
  printf("#%d: %.1f\\n", a->id, a->score);
}`,
    },
    example: {
      title: "Safe File Open & Close",
      language: "c",
      code: `FILE *fp = fopen("log.txt", "r");
if (fp != NULL) {
  char line[128];
  while (fgets(line, sizeof(line), fp) != NULL) {
    printf("%s", line);
  }
  fclose(fp);
}`,
      explanation:
        "fgets() bounds reads to sizeof(line), preventing buffer overflows unlike legacy gets().",
    },
    commonMistakes: [
      "Using gets() or unbounded scanf('%s') which risk buffer overflows.",
      "Forgetting fclose(fp) when returning early from a function.",
    ],
    keyTakeaways: [
      "Use -> for struct pointers and pass large structs as const pointers.",
      "Always use bounded I/O functions like fgets().",
    ],
  },

  // ── C++ (3) ───────────────────────────────────────────────────────────────
  {
    id: "cpp-references-raii",
    skillSlug: "cpp",
    title: "References, Const Correctness & RAII",
    explanation:
      "Modern C++ improves safety over C by introducing references (&) that cannot be null and RAII (Resource Acquisition Is Initialization), where destructors automatically release memory, files, and locks when an object leaves scope.",
    keyConcepts: [
      "Pass large objects by const T& to avoid copying while preventing mutation",
      "RAII ties resource lifetime to object scope (e.g. std::vector, std::unique_ptr)",
      "Prefer std::unique_ptr and std::vector over raw new/delete",
      "Use nullptr instead of 0 or NULL for pointer literals",
    ],
    syntaxOrFormulas: {
      label: "Const Reference & Range Loop",
      language: "cpp",
      code: `#include <vector>
#include <iostream>

void printAll(const std::vector<int>& nums) {
  for (int x : nums) std::cout << x << ' ';
}`,
    },
    example: {
      title: "Automatic Cleanup with std::unique_ptr",
      language: "cpp",
      code: `#include <memory>

void process() {
  auto ptr = std::make_unique<int>(99);
  // Automatically freed when 'ptr' leaves scope—even if an exception occurs
}`,
      explanation:
        "std::make_unique eliminates manual delete calls and prevents memory leaks across early returns.",
    },
    commonMistakes: [
      "Passing std::vector or std::string by value inside tight loops instead of const&.",
      "Managing raw owning pointers with new/delete instead of smart pointers or containers.",
    ],
    keyTakeaways: [
      "Default to const T& for read-only parameters.",
      "Let RAII containers and smart pointers manage memory automatically.",
    ],
  },
  {
    id: "cpp-stl-containers",
    skillSlug: "cpp",
    title: "STL Containers: Vector, Map, Set & Queue",
    explanation:
      "The C++ Standard Template Library (STL) provides battle-tested generic containers with known time-complexity guarantees for dynamic arrays, hash maps, ordered sets, stacks, and priority queues.",
    keyConcepts: [
      "std::vector<T>: contiguous dynamic array, O(1) amortized push_back and random access",
      "std::unordered_map<K, V>: hash table with O(1) average lookup",
      "std::set<T> / std::map<K, V>: balanced trees with O(log n) sorted operations",
      "std::priority_queue<T>: binary heap for O(log n) push/pop and O(1) top",
    ],
    syntaxOrFormulas: {
      label: "Frequency Count with unordered_map",
      language: "cpp",
      code: `std::unordered_map<std::string, int> freq;
for (const auto& word : words) {
  freq[word]++;
}`,
    },
    example: {
      title: "Two-Sum Lookup in O(n)",
      language: "cpp",
      code: `std::unordered_map<int, int> seen;
for (int i = 0; i < (int)nums.size(); i++) {
  int need = target - nums[i];
  if (seen.count(need)) return {seen[need], i};
  seen[nums[i]] = i;
}`,
      explanation:
        "Using unordered_map reduces pair lookup from O(n²) nested loops to O(n) average time.",
    },
    commonMistakes: [
      "Using map[key] to check existence (which inserts a default value if missing); use .count() or .find() instead.",
      "Holding iterators/references to std::vector elements after push_back causes reallocation.",
    ],
    keyTakeaways: [
      "Choose vector by default for sequences and unordered_map for key-value lookups.",
      "Use .find() or .contains() (C++20) when checking keys without mutating the map.",
    ],
  },
  {
    id: "cpp-templates-algorithms",
    skillSlug: "cpp",
    title: "Templates & STL Algorithms",
    explanation:
      "Templates let C++ functions and classes operate generically over any type with zero runtime overhead, while <algorithm> provides optimized sorting, binary search, and range transforms.",
    keyConcepts: [
      "template <typename T> generates type-safe code at compile time",
      "std::sort(begin, end) runs in O(n log n) time",
      "std::binary_search / std::lower_bound require a sorted range",
      "Lambdas ([](const auto& a, const auto& b) { ... }) define inline comparators",
    ],
    syntaxOrFormulas: {
      label: "Generic Function & Custom Sort",
      language: "cpp",
      code: `template <typename T>
T clampMax(T val, T limit) {
  return val > limit ? limit : val;
}

std::sort(items.begin(), items.end(), [](int a, int b) {
  return a > b; // descending
});`,
    },
    example: {
      title: "Finding Lower Bound in Sorted Vector",
      language: "cpp",
      code: `std::vector<int> scores = {50, 65, 80, 95};
auto it = std::lower_bound(scores.begin(), scores.end(), 70);
// *it == 80 (first element >= 70)`,
      explanation:
        "lower_bound finds the insertion point in O(log n) time on sorted ranges.",
    },
    commonMistakes: [
      "Writing custom comparators that violate strict weak ordering (e.g. using <= instead of <).",
      "Calling binary_search or lower_bound on an unsorted container.",
    ],
    keyTakeaways: [
      "Always use strict inequality (< or >) in sort comparators.",
      "Prefer <algorithm> primitives over hand-rolled sorting or search loops.",
    ],
  },

  // ── Java (3) ──────────────────────────────────────────────────────────────
  {
    id: "java-types-classes",
    skillSlug: "java",
    title: "Java Classes, Types & Exception Handling",
    explanation:
      "Java is a statically typed, object-oriented language running on the Java Virtual Machine (JVM). Every Java program organizes code into classes and packages, using try/catch blocks to handle runtime exceptions cleanly.",
    keyConcepts: [
      "Primitives (int, double, boolean) vs reference types (String, List, custom objects)",
      "Access modifiers: private (class-only), public, protected",
      "String equality must use .equals(), never == (which compares object references)",
      "Checked vs unchecked exceptions handled with try/catch/finally or try-with-resources",
    ],
    syntaxOrFormulas: {
      label: "Encapsulated Java Class",
      language: "java",
      code: `public class Skill {
  private final String name;
  public Skill(String name) { this.name = name; }
  public String getName() { return name; }
}`,
    },
    example: {
      title: "Safe String Comparison",
      language: "java",
      code: `String level = "Beginner";
if ("Beginner".equals(level)) {
  System.out.println("Entry-level track");
}`,
      explanation:
        "Calling \"Beginner\".equals(level) compares character contents and safely returns false even if level is null.",
    },
    commonMistakes: [
      "Comparing Strings with == instead of .equals().",
      "Catching generic Exception and swallowing it with an empty catch block.",
    ],
    keyTakeaways: [
      "Always use .equals() for String and object value comparison.",
      "Keep fields private and expose explicit constructors or getters.",
    ],
  },
  {
    id: "java-collections-generics",
    skillSlug: "java",
    title: "Java Collections Framework & Generics",
    explanation:
      "The Java Collections Framework provides type-safe generic data structures through interfaces—List, Set, Map, and Queue—backed by implementations like ArrayList, HashSet, and HashMap.",
    keyConcepts: [
      "Program to interfaces: List<String> list = new ArrayList<>();",
      "HashMap<K, V> provides O(1) average key lookup; TreeMap keeps keys sorted",
      "HashSet<T> stores unique elements with fast membership checks",
      "Generics (<T>) prevent ClassCastException at compile time",
    ],
    syntaxOrFormulas: {
      label: "List & Map Usage",
      language: "java",
      code: `List<String> skills = new ArrayList<>(List.of("Java", "Python"));
Map<String, Integer> counts = new HashMap<>();
counts.put("Java", counts.getOrDefault("Java", 0) + 1);`,
    },
    example: {
      title: "Deduplicating Tags with Set",
      language: "java",
      code: `Set<String> unique = new LinkedHashSet<>(List.of("java", "oop", "java"));
// Preserves insertion order: ["java", "oop"]`,
      explanation:
        "LinkedHashSet removes duplicates while keeping the original insertion order.",
    },
    commonMistakes: [
      "Modifying a List inside a standard for-each loop (throws ConcurrentModificationException); use removeIf() or an Iterator.",
      "Using raw types (List instead of List<String>).",
    ],
    keyTakeaways: [
      "Declare variables using interfaces (List, Map, Set) rather than concrete classes.",
      "Use getOrDefault() or computeIfAbsent() for clean Map updates.",
    ],
  },
  {
    id: "java-streams-interfaces",
    skillSlug: "java",
    title: "Interfaces, Lambdas & Java Streams",
    explanation:
      "Java interfaces define behavioral contracts, and functional interfaces (single abstract method) work seamlessly with lambda expressions and the Stream API for declarative collection processing.",
    keyConcepts: [
      "Interfaces define what a class can do without dictating implementation",
      "Lambdas (x -> x.length() > 3) implement functional interfaces concisely",
      "Streams pipeline filter(), map(), sorted(), and collect() lazily",
      "Optional<T> models potentially absent return values explicitly",
    ],
    syntaxOrFormulas: {
      label: "Stream Filter & Map",
      language: "java",
      code: `List<String> beginner = skills.stream()
  .filter(s -> s.getLevel().equals("Beginner"))
  .map(Skill::getName)
  .toList();`,
    },
    example: {
      title: "Summing Durations with mapToInt",
      language: "java",
      code: `int totalMins = lessons.stream()
  .mapToInt(Lesson::getMinutes)
  .sum();`,
      explanation:
        "mapToInt avoids boxing overhead and provides direct .sum() and .average() aggregations.",
    },
    commonMistakes: [
      "Calling .get() on an Optional without checking .isPresent() or using .orElse().",
      "Reusing a Stream variable after a terminal operation (streams can only be consumed once).",
    ],
    keyTakeaways: [
      "Use Streams for clear, non-mutating transformations.",
      "Handle Optional values safely with orElse(), orElseThrow(), or map().",
    ],
  },

  // ── Python (3) ────────────────────────────────────────────────────────────
  {
    id: "python-syntax-structures",
    skillSlug: "python",
    title: "Python Data Structures & Comprehensions",
    explanation:
      "Python's built-in data structures—list, tuple, dict, and set—cover most everyday modeling needs. List and dictionary comprehensions express filtering and mapping in a single readable line.",
    keyConcepts: [
      "list (mutable sequence), tuple (immutable sequence), dict (hash map), set (unique items)",
      "List slicing: items[start:stop:step] and negative indexing (items[-1])",
      "Comprehensions: [expr for item in iterable if condition]",
      "Indentation (4 spaces) defines code blocks instead of braces",
    ],
    syntaxOrFormulas: {
      label: "Comprehensions & Dict Lookup",
      language: "python",
      code: `scores = {"alice": 88, "bob": 64, "carol": 92}
passed = [name for name, s in scores.items() if s >= 70]
# ['alice', 'carol']`,
    },
    example: {
      title: "Safe Dictionary Access with .get()",
      language: "python",
      code: `counts = {}
for tag in ["python", "sql", "python"]:
    counts[tag] = counts.get(tag, 0) + 1
# {'python': 2, 'sql': 1}`,
      explanation:
        "counts.get(tag, 0) returns 0 when tag is missing instead of raising a KeyError.",
    },
    commonMistakes: [
      "Using a mutable list or dict as a default function parameter (def add(x, items=[]):).",
      "Modifying a list while iterating over it directly.",
    ],
    keyTakeaways: [
      "Use None as the default for mutable parameters and initialize inside the function.",
      "Prefer comprehensions and .get() for concise, safe Python code.",
    ],
  },
  {
    id: "python-functions-modules",
    skillSlug: "python",
    title: "Functions, Type Hints & Modules",
    explanation:
      "Well-structured Python code groups logic into focused functions with docstrings and optional type hints, organized into modules and packages with explicit imports.",
    keyConcepts: [
      "Positional, keyword, *args, and **kwargs parameters",
      "Type hints (def mean(xs: list[float]) -> float:) improve readability and tooling",
      "if __name__ == '__main__': guards script entrypoints from running on import",
      "f-strings (f'{name}: {score:.1f}%') format values cleanly",
    ],
    syntaxOrFormulas: {
      label: "Typed Function & Entrypoint Guard",
      language: "python",
      code: `def average(values: list[float]) -> float:
    if not values:
        return 0.0
    return sum(values) / len(values)

if __name__ == "__main__":
    print(f"Avg: {average([80.0, 90.0]):.1f}")`,
    },
    example: {
      title: "Returning Early on Empty Input",
      language: "python",
      code: `def normalize_slug(raw: str) -> str:
    cleaned = raw.strip().lower()
    if not cleaned:
        raise ValueError("Slug cannot be empty")
    return cleaned.replace(" ", "-")`,
      explanation:
        "Validating early with clear ValueError messages prevents silent bad data downstream.",
    },
    commonMistakes: [
      "Dividing by len(values) without checking for an empty list (ZeroDivisionError).",
      "Using wildcard imports (from module import *) which pollute the namespace.",
    ],
    keyTakeaways: [
      "Guard edge cases like empty inputs at the top of functions.",
      "Always wrap executable script logic in if __name__ == '__main__':.",
    ],
  },
  {
    id: "python-files-environments",
    skillSlug: "python",
    title: "Context Managers, Exceptions & Virtual Environments",
    explanation:
      "Python's with statement guarantees files and resources close automatically even if an exception occurs, while virtual environments (venv) isolate project dependencies cleanly.",
    keyConcepts: [
      "with open(path, 'r', encoding='utf-8') as f: auto-closes file handles",
      "Catch specific exceptions (ValueError, FileNotFoundError), never bare except:",
      "python -m venv .venv isolates packages per project",
      "requirements.txt or pyproject.toml pins reproducible dependencies",
    ],
    syntaxOrFormulas: {
      label: "Safe File Reading with Context Manager",
      language: "python",
      code: `import json

with open("data.json", "r", encoding="utf-8") as f:
    payload = json.load(f)`,
    },
    example: {
      title: "Handling Missing Files Gracefully",
      language: "python",
      code: `from pathlib import Path

def read_optional(path_str: str) -> str:
    path = Path(path_str)
    if not path.exists():
        return ""
    return path.read_text(encoding="utf-8")`,
      explanation:
        "pathlib.Path provides cross-platform paths and safe UTF-8 text reading.",
    },
    commonMistakes: [
      "Using bare except: which catches KeyboardInterrupt and hides bugs.",
      "Installing project libraries globally instead of inside a virtual environment.",
    ],
    keyTakeaways: [
      "Always use with statements for file and network resources.",
      "Isolate every Python project in its own virtual environment.",
    ],
  },

  // ── Data Structures & Algorithms (3) ──────────────────────────────────────
  {
    id: "dsa-complexity-big-o",
    skillSlug: "data-structures-algorithms",
    title: "Big-O Time & Space Complexity",
    explanation:
      "Big-O notation describes how an algorithm's runtime or memory grows as input size n increases, allowing you to compare solutions independent of hardware.",
    keyConcepts: [
      "O(1) constant (hash lookup, array index) < O(log n) (binary search)",
      "O(n) linear (single pass) < O(n log n) (merge/quick sort) < O(n²) (nested loops)",
      "Drop constant factors and lower-order terms (3n² + 5n -> O(n²))",
      "Space complexity counts auxiliary memory beyond the input itself",
    ],
    syntaxOrFormulas: {
      label: "Binary Search in O(log n)",
      language: "javascript",
      code: `function binarySearch(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    },
    example: {
      title: "Trading O(n) Space for O(n) Time",
      language: "javascript",
      code: `function hasDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}`,
      explanation:
        "A Set checks membership in O(1) average time, reducing duplicate detection from O(n²) nested loops to O(n) time and O(n) space.",
    },
    commonMistakes: [
      "Calling array.includes() inside a for loop and assuming the total is O(n) (it is O(n²)).",
      "Computing (lo + hi) / 2 in fixed-width integer languages without avoiding overflow.",
    ],
    keyTakeaways: [
      "Identify nested loops and hidden linear operations (.includes, .splice) inside loops.",
      "Hash sets and maps frequently turn O(n²) brute-force checks into O(n).",
    ],
  },
  {
    id: "dsa-linear-structures",
    skillSlug: "data-structures-algorithms",
    title: "Arrays, Hash Maps, Stacks & Queues",
    explanation:
      "Linear structures organize elements sequentially or by key. Choosing between contiguous arrays, hash tables, LIFO stacks, and FIFO queues directly determines algorithm efficiency.",
    keyConcepts: [
      "Two-pointer & sliding-window patterns solve subarray/string problems in O(n)",
      "Stack (LIFO): parentheses matching, undo history, DFS traversal",
      "Queue (FIFO): task scheduling, breadth-first search (BFS)",
      "Hash Map: frequency counting, caching, index mapping in O(1) average",
    ],
    syntaxOrFormulas: {
      label: "Stack Bracket Validator",
      language: "javascript",
      code: `function isValidParens(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (!pairs[ch]) stack.push(ch);
    else if (stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}`,
    },
    example: {
      title: "Fixed-Size Sliding Window Max Sum",
      language: "javascript",
      code: `function maxSubarraySum(nums, k) {
  let windowSum = 0, best = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    windowSum += nums[i];
    if (i >= k) windowSum -= nums[i - k];
    if (i >= k - 1) best = Math.max(best, windowSum);
  }
  return k > 0 && nums.length >= k ? best : 0;
}`,
      explanation:
        "Adding the entering element and subtracting the leaving element computes every window sum in O(n) total time.",
    },
    commonMistakes: [
      "Using array.shift() in a hot BFS loop (O(n) per shift in JS); use an index pointer or deque.",
      "Forgetting to check stack.length === 0 after iterating in bracket matching.",
    ],
    keyTakeaways: [
      "Use stacks for nested/LIFO state and queues for level-order/FIFO processing.",
      "Sliding windows avoid recomputing overlapping subarrays.",
    ],
  },
  {
    id: "dsa-trees-graphs-dp",
    skillSlug: "data-structures-algorithms",
    title: "Trees, Graphs (BFS/DFS) & Dynamic Programming",
    explanation:
      "Trees and graphs model hierarchical and networked relationships. Depth-First Search (DFS) explores deep paths via recursion or a stack, Breadth-First Search (BFS) finds shortest unweighted paths via a queue, and Dynamic Programming caches overlapping subproblems.",
    keyConcepts: [
      "DFS (Preorder, Inorder, Postorder) uses recursion or an explicit stack",
      "BFS explores level by level using a queue and a visited set",
      "Always track visited nodes in graphs to prevent infinite cycles",
      "DP applies when a problem has optimal substructure and overlapping subproblems",
    ],
    syntaxOrFormulas: {
      label: "Bottom-Up DP (Climbing Stairs)",
      language: "javascript",
      code: `function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}`,
    },
    example: {
      title: "Graph BFS Shortest Distance",
      language: "javascript",
      code: `function bfsReachable(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  for (let idx = 0; idx < queue.length; idx++) {
    const node = queue[idx];
    for (const next of graph[node] || []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }
  return visited;
}`,
      explanation:
        "Marking nodes visited when enqueuing (rather than when dequeuing) avoids pushing duplicates into the queue.",
    },
    commonMistakes: [
      "Omitting a visited set on cyclic graphs, causing infinite recursion or loops.",
      "Forgetting the base case in recursive DFS or top-down memoization.",
    ],
    keyTakeaways: [
      "Mark graph nodes visited as soon as they are queued.",
      "Turn exponential recursion into linear/polynomial time by memoizing repeated subproblems.",
    ],
  },

  // ── Object-Oriented Programming (3) ───────────────────────────────────────
  {
    id: "oop-four-pillars",
    skillSlug: "object-oriented-programming",
    title: "The Four Pillars of OOP",
    explanation:
      "Object-Oriented Programming models software as interacting objects that bundle state and behavior. The four pillars—Encapsulation, Abstraction, Inheritance, and Polymorphism—keep large codebases modular and extensible.",
    keyConcepts: [
      "Encapsulation: hide internal state behind controlled methods/validators",
      "Abstraction: expose what an object does while hiding complex internals",
      "Inheritance: derive specialized subtypes from a shared base contract",
      "Polymorphism: treat different implementations uniformly through a common interface",
    ],
    syntaxOrFormulas: {
      label: "Polymorphic Interface Contract",
      language: "typescript",
      code: `interface Notifier {
  send(message: string): void;
}

class InAppNotifier implements Notifier {
  send(message: string) { console.log("In-app:", message); }
}`,
    },
    example: {
      title: "Encapsulating Invariants in a Class",
      language: "javascript",
      code: `class ProgressTracker {
  #completed = new Set();
  markDone(lessonId) {
    if (lessonId) this.#completed.add(lessonId);
  }
  get count() {
    return this.#completed.size;
  }
}`,
      explanation:
        "Private field #completed prevents external code from mutating the Set directly, guaranteeing valid state.",
    },
    commonMistakes: [
      "Exposing mutable internal arrays/sets directly via getters without protection.",
      "Using inheritance solely to share a helper function when composition is cleaner.",
    ],
    keyTakeaways: [
      "Encapsulate invariants inside the class that owns the data.",
      "Use polymorphism to eliminate sprawling if/else type-switching blocks.",
    ],
  },
  {
    id: "oop-composition-inheritance",
    skillSlug: "object-oriented-programming",
    title: "Composition Over Inheritance",
    explanation:
      "Deep inheritance trees couple subclasses tightly to parent implementation details. Composition builds complex behavior by combining small, focused collaborator objects ('has-a' instead of 'is-a').",
    keyConcepts: [
      "Inheritance models strict 'is-a' relationships; composition models 'has-a'",
      "Composition lets behavior change dynamically without altering class hierarchies",
      "Keep inheritance hierarchies shallow (1–2 levels max)",
      "Inject dependencies through constructors for easy unit testing",
    ],
    syntaxOrFormulas: {
      label: "Constructor Dependency Injection",
      language: "javascript",
      code: `class QuizService {
  constructor(repository, notifier) {
    this.repository = repository;
    this.notifier = notifier;
  }
}`,
    },
    example: {
      title: "Composing Behavior Instead of Subclassing",
      language: "javascript",
      code: `class EnrollmentService {
  constructor(userRepo, notificationService) {
    this.userRepo = userRepo;
    this.notificationService = notificationService;
  }
  async enroll(uid, roadmapId) {
    await this.userRepo.addRoadmap(uid, roadmapId);
    await this.notificationService.send(uid, "Enrolled!");
  }
}`,
      explanation:
        "Passing userRepo and notificationService lets tests swap in lightweight mocks without modifying EnrollmentService.",
    },
    commonMistakes: [
      "Creating brittle 4-level inheritance chains (Base -> Auth -> User -> Admin -> SuperAdmin).",
      "Hardcoding concrete dependencies inside constructors instead of injecting them.",
    ],
    keyTakeaways: [
      "Favor small composable collaborators over deep inheritance.",
      "Inject dependencies to decouple business logic from storage or transport.",
    ],
  },
  {
    id: "oop-solid-principles",
    skillSlug: "object-oriented-programming",
    title: "SOLID Design Principles",
    explanation:
      "SOLID is a set of five object-oriented design guidelines that keep modules cohesive, easy to extend, and safe to refactor as requirements evolve.",
    keyConcepts: [
      "S — Single Responsibility: one cohesive reason for a class or module to change",
      "O — Open/Closed: open for extension via new implementations, closed for risky edits",
      "L — Liskov Substitution: subtypes must honor the parent's behavioral contract",
      "I & D — Interface Segregation & Dependency Inversion: depend on narrow abstractions",
    ],
    syntaxOrFormulas: {
      label: "Open/Closed Strategy Map",
      language: "javascript",
      code: `const graders = {
  mcq: (q, ans) => q.accepted.includes(ans),
  short_answer: (q, ans) => q.accepted.includes(ans.trim().toLowerCase()),
};`,
    },
    example: {
      title: "Separating Validation from Persistence (SRP)",
      language: "javascript",
      code: `function validateNoteInput(body) { /* returns { data, errors } */ }
async function saveNote(uid, data) { /* persists to MongoDB */ }`,
      explanation:
        "Splitting input sanitization from database persistence lets each function be tested and reused independently.",
    },
    commonMistakes: [
      "Building 'God classes' that handle HTTP parsing, validation, database queries, and emails together.",
      "Adding abstract factories prematurely before multiple implementations actually exist.",
    ],
    keyTakeaways: [
      "Keep classes and functions single-purpose with clear boundaries.",
      "Apply SOLID pragmatically to reduce coupling without over-engineering.",
    ],
  },
];
