export const aiDataScienceStudyNotes = [
  // ── Mathematics for AI (3) ────────────────────────────────────────────────
  {
    id: "math-ai-vectors-matrices",
    skillSlug: "mathematics-for-ai",
    title: "Vectors, Matrices & Dot Products",
    explanation:
      "Data points, features, and neural network weights are represented as vectors and matrices. Matrix multiplication transforms feature vectors from one representation space to another, while dot products measure alignment and similarity.",
    keyConcepts: [
      "A vector x ∈ ℝⁿ represents n numerical features",
      "Dot product: x · y = Σ xᵢ yᵢ = ||x|| ||y|| cos(θ)",
      "Matrix product (m × k) · (k × n) produces shape (m × n)",
      "Cosine similarity measures semantic closeness between embeddings",
    ],
    syntaxOrFormulas: {
      label: "Dot Product & Cosine Similarity",
      language: "text",
      code: `x · y = Σ (xᵢ * yᵢ)
||x|| = sqrt(Σ xᵢ²)
cos(θ) = (x · y) / (||x|| * ||y||)`,
    },
    example: {
      title: "Computing Dot Product & Similarity in Python",
      language: "python",
      code: `import math

x = [3.0, 4.0]
y = [6.0, 8.0]
dot = sum(a * b for a, b in zip(x, y))         # 50.0
norm_x = math.sqrt(sum(a * a for a in x))      # 5.0
norm_y = math.sqrt(sum(b * b for b in y))      # 10.0
cos_sim = dot / (norm_x * norm_y)              # 1.0 (parallel vectors)`,
      explanation:
        "Because y is a positive scalar multiple of x, their angle θ is 0° and cosine similarity equals 1.0.",
    },
    commonMistakes: [
      "Multiplying matrices whose inner dimensions do not match (A.shape[1] != B.shape[0]).",
      "Confusing element-wise product (Hadamard) with matrix multiplication (@).",
    ],
    keyTakeaways: [
      "Track tensor/matrix shapes at every layer or transformation step.",
      "Dot products and cosine similarity underpin linear layers and vector search.",
    ],
  },
  {
    id: "math-ai-gradients-chain-rule",
    skillSlug: "mathematics-for-ai",
    title: "Derivatives, Gradients & Gradient Descent",
    explanation:
      "Training an AI model means adjusting parameters θ to minimize a loss function L(θ). The gradient ∇L(θ) points in the direction of steepest ascent, so stepping in the opposite direction reduces loss.",
    keyConcepts: [
      "Partial derivative ∂L/∂wᵢ measures how loss changes as weight wᵢ changes",
      "Gradient vector ∇L collects all partial derivatives",
      "Chain rule: d/dx f(g(x)) = f'(g(x)) · g'(x) powers backpropagation",
      "Learning rate η controls step size: θ_new = θ_old - η ∇L(θ_old)",
    ],
    syntaxOrFormulas: {
      label: "Gradient Descent Update Rule",
      language: "text",
      code: `θ ← θ - η · ∇_θ L(θ)
For f(w) = (w - 3)²:
f'(w) = 2(w - 3)`,
    },
    example: {
      title: "One Gradient Descent Step by Hand",
      language: "python",
      code: `w = 7.0
lr = 0.1
grad = 2 * (w - 3.0)   # 8.0
w = w - lr * grad      # 7.0 - 0.8 = 6.2 (closer to minimum w = 3.0)`,
      explanation:
        "With positive gradient 8.0, subtracting lr * grad moves w downward toward the minimum at w = 3.0.",
    },
    commonMistakes: [
      "Setting learning rate η too high, causing loss to oscillate or diverge to NaN.",
      "Setting η too low, causing training to stall.",
    ],
    keyTakeaways: [
      "Gradients point uphill; gradient descent steps opposite the gradient.",
      "The chain rule decomposes derivatives through arbitrarily deep compositions.",
    ],
  },
  {
    id: "math-ai-probability-bayes",
    skillSlug: "mathematics-for-ai",
    title: "Probability, Expectation & Bayes' Theorem",
    explanation:
      "AI models output probabilities rather than absolute certainties. Conditional probability and Bayes' theorem formalize how beliefs update when new evidence arrives.",
    keyConcepts: [
      "Probabilities satisfy 0 ≤ P(A) ≤ 1 and Σ P(x) = 1",
      "Conditional probability: P(A | B) = P(A ∩ B) / P(B)",
      "Bayes' theorem: P(H | E) = [P(E | H) · P(H)] / P(E)",
      "Expected value E[X] = Σ x · P(X = x) summarizes average outcome",
    ],
    syntaxOrFormulas: {
      label: "Bayes' Theorem",
      language: "text",
      code: `P(H | E) = (P(E | H) * P(H)) / P(E)
Softmax(zᵢ) = exp(zᵢ) / Σⱼ exp(zⱼ)`,
    },
    example: {
      title: "Updating Posterior Probability with Evidence",
      language: "python",
      code: `p_spam = 0.20
p_kw_given_spam = 0.75
p_kw_given_ham = 0.10
p_kw = p_kw_given_spam * p_spam + p_kw_given_ham * (1 - p_spam) # 0.23
p_spam_given_kw = (p_kw_given_spam * p_spam) / p_kw             # ~0.652`,
      explanation:
        "Observing a strong keyword raises the probability of spam from the 20% prior to 65.2% posterior.",
    },
    commonMistakes: [
      "Confusing P(E | H) with P(H | E) (the base-rate fallacy).",
      "Ignoring class priors when datasets are heavily imbalanced.",
    ],
    keyTakeaways: [
      "Always account for base rates (priors) when interpreting conditional probabilities.",
      "Softmax converts raw model logits into a valid probability distribution summing to 1.",
    ],
  },

  // ── Machine Learning (3) ──────────────────────────────────────────────────
  {
    id: "ml-supervised-learning",
    skillSlug: "machine-learning",
    title: "Supervised Learning: Regression & Classification",
    explanation:
      "Supervised learning trains a function f(X) -> y from labeled input-output pairs. Regression predicts continuous quantities (e.g. house price), while classification predicts discrete categories (e.g. spam vs ham).",
    keyConcepts: [
      "Features X (inputs) and target labels y (ground truth)",
      "Linear regression fits ŷ = w·x + b by minimizing Mean Squared Error (MSE)",
      "Logistic regression maps linear scores through sigmoid σ(z) = 1 / (1 + e⁻ᶻ)",
      "Tree-based models (Random Forest, Gradient Boosting) capture non-linear feature interactions",
    ],
    syntaxOrFormulas: {
      label: "MSE Loss & Sigmoid Function",
      language: "text",
      code: `MSE = (1/n) Σ (yᵢ - ŷᵢ)²
σ(z) = 1 / (1 + exp(-z))`,
    },
    example: {
      title: "Training a Baseline Classifier with scikit-learn",
      language: "python",
      code: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LogisticRegression(max_iter=1000).fit(X_train, y_train)
accuracy = model.score(X_test, y_test)`,
      explanation:
        "Splitting train/test data before fitting ensures accuracy is measured on unseen examples.",
    },
    commonMistakes: [
      "Evaluating model accuracy on the training set instead of a held-out test set.",
      "Fitting scalers or encoders on the full dataset before splitting (data leakage).",
    ],
    keyTakeaways: [
      "Split data into train and test sets before any preprocessing or fitting.",
      "Start with a simple linear or tree baseline before tuning complex models.",
    ],
  },
  {
    id: "ml-generalization-crossval",
    skillSlug: "machine-learning",
    title: "Overfitting, Bias–Variance & Cross-Validation",
    explanation:
      "A model is only useful if it generalizes to unseen data. High bias (underfitting) misses underlying patterns; high variance (overfitting) memorizes noise in the training set.",
    keyConcepts: [
      "Underfitting: both training error and validation error are high",
      "Overfitting: training error is very low, but validation error is high",
      "k-Fold Cross-Validation averages validation scores across k disjoint folds",
      "Regularization (L1/L2 penalties) constrains model complexity",
    ],
    syntaxOrFormulas: {
      label: "L2 Regularized Objective",
      language: "text",
      code: `J(w) = Loss(y, ŷ) + λ Σ wⱼ²
(Larger λ shrinks weights and reduces variance)`,
    },
    example: {
      title: "Preventing Leakage with Pipeline + Cross-Validation",
      language: "python",
      code: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge
from sklearn.model_selection import cross_val_score

pipe = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
scores = cross_val_score(pipe, X_train, y_train, cv=5)`,
      explanation:
        "Wrapping StandardScaler inside a Pipeline fits mean/variance strictly inside each training fold during cross-validation.",
    },
    commonMistakes: [
      "Tuning hyperparameters directly on the final test set instead of validation folds.",
      "Computing normalization statistics across train + test combined.",
    ],
    keyTakeaways: [
      "Compare training vs validation scores to diagnose underfitting vs overfitting.",
      "Always wrap preprocessing inside scikit-learn Pipelines.",
    ],
  },
  {
    id: "ml-evaluation-metrics",
    skillSlug: "machine-learning",
    title: "Classification & Regression Evaluation Metrics",
    explanation:
      "Raw accuracy can be misleading on imbalanced datasets (e.g. 99% negative class). Precision, recall, F1, ROC-AUC, MAE, and RMSE measure specific error tradeoffs.",
    keyConcepts: [
      "Precision = TP / (TP + FP) — how many predicted positives are actually positive",
      "Recall = TP / (TP + FN) — how many actual positives the model caught",
      "F1 = 2 · (Precision · Recall) / (Precision + Recall)",
      "RMSE penalizes large errors more heavily than MAE",
    ],
    syntaxOrFormulas: {
      label: "Core Evaluation Formulas",
      language: "text",
      code: `Precision = TP / (TP + FP)
Recall    = TP / (TP + FN)
MAE       = (1/n) Σ |yᵢ - ŷᵢ|
RMSE      = sqrt((1/n) Σ (yᵢ - ŷᵢ)²)`,
    },
    example: {
      title: "Why Accuracy Fails on 99:1 Imbalance",
      language: "python",
      code: `# If 99% of transactions are legitimate, predicting "legitimate" always gives 99% accuracy
# yet 0% Recall on fraud cases!
tp, fp, fn = 8, 2, 12
precision = tp / (tp + fp)   # 0.80
recall = tp / (tp + fn)      # 0.40`,
      explanation:
        "Precision and recall expose missed positive cases that overall accuracy hides.",
    },
    commonMistakes: [
      "Reporting only accuracy on imbalanced binary classification tasks.",
      "Optimizing RMSE when outliers are data-entry errors (where MAE is more robust).",
    ],
    keyTakeaways: [
      "Align metrics with domain cost: high recall when missing positives is costly; high precision when false alarms are costly.",
      "Inspect confusion matrices alongside aggregate scores.",
    ],
  },

  // ── Deep Learning (3) ─────────────────────────────────────────────────────
  {
    id: "dl-perceptrons-activations",
    skillSlug: "deep-learning",
    title: "Neural Networks & Non-Linear Activations",
    explanation:
      "A neural network stacks layers of linear transformations followed by non-linear activation functions. Without non-linear activations, any stack of linear layers collapses into a single linear model.",
    keyConcepts: [
      "Layer computation: a = φ(W · x + b)",
      "ReLU(z) = max(0, z) prevents vanishing gradients in hidden layers",
      "Sigmoid / Softmax map output logits to probabilities",
      "Universal approximation relies on non-linearities between layers",
    ],
    syntaxOrFormulas: {
      label: "Forward Layer & ReLU",
      language: "text",
      code: `z = W · x + b
ReLU(z) = max(0, z)`,
    },
    example: {
      title: "Computing a Single Neuron Output",
      language: "python",
      code: `w = [0.5, -1.2]
x = [4.0, 1.0]
b = 0.2
z = w[0] * x[0] + w[1] * x[1] + b   # 2.0 - 1.2 + 0.2 = 1.0
activation = max(0.0, z)            # ReLU(1.0) = 1.0`,
      explanation:
        "The weighted sum produces z = 1.0, and ReLU passes positive values unchanged while clamping negatives to 0.",
    },
    commonMistakes: [
      "Omitting activation functions between hidden dense layers.",
      "Initializing all weights to identical zeros (causing symmetric neurons that learn identical features).",
    ],
    keyTakeaways: [
      "Non-linear activations give deep networks expressive power.",
      "Use ReLU/GELU in hidden layers and task-appropriate activations on outputs.",
    ],
  },
  {
    id: "dl-backprop-optimization",
    skillSlug: "deep-learning",
    title: "Backpropagation, Optimizers & Regularization",
    explanation:
      "Backpropagation applies the chain rule backward from the loss to every layer so optimizers like SGD or Adam can update weights. Regularization techniques like dropout and early stopping prevent memorization.",
    keyConcepts: [
      "Training loop: forward pass -> loss -> backward gradients -> optimizer step",
      "Adam adapts per-parameter learning rates using momentum and squared gradients",
      "Dropout randomly zeroes a fraction of activations during training only",
      "Early stopping halts training when validation loss stops improving",
    ],
    syntaxOrFormulas: {
      label: "Cross-Entropy Loss (Binary)",
      language: "text",
      code: `L = -[ y · log(p) + (1 - y) · log(1 - p) ]`,
    },
    example: {
      title: "Interpreting Train vs Validation Loss Curves",
      language: "text",
      code: `Epoch 10: train_loss = 0.25, val_loss = 0.27  (generalizing well)
Epoch 40: train_loss = 0.04, val_loss = 0.48  (overfitting — trigger early stopping)`,
      explanation:
        "Diverging training and validation loss signals memorization; restoring the Epoch 10 weights preserves generalization.",
    },
    commonMistakes: [
      "Leaving dropout enabled during inference/evaluation.",
      "Forgetting to zero accumulated gradients between training batches.",
    ],
    keyTakeaways: [
      "Monitor validation loss—not just training loss—every epoch.",
      "Use Adam as a strong default optimizer and add dropout/weight decay if overfitting appears.",
    ],
  },
  {
    id: "dl-architectures-cnn-transformer",
    skillSlug: "deep-learning",
    title: "CNNs, Sequence Models & Transformers",
    explanation:
      "Specialized neural architectures encode inductive biases for different modalities: Convolutional Neural Networks (CNNs) exploit spatial locality in images, while Transformers use self-attention to model long-range relationships in sequences.",
    keyConcepts: [
      "CNNs slide shared convolutional filters across height and width",
      "Pooling / strided convolutions downsample spatial dimensions",
      "Self-attention computes pairwise token relevance via Queries, Keys, and Values",
      "Positional encodings inject token order into parallel Transformer layers",
    ],
    syntaxOrFormulas: {
      label: "Scaled Dot-Product Attention",
      language: "text",
      code: `Attention(Q, K, V) = softmax((Q · Kᵀ) / sqrt(d_k)) · V`,
    },
    example: {
      title: "Choosing an Architecture by Modality",
      language: "text",
      code: `- Tabular features -> Gradient Boosted Trees or MLP
- 2D Images        -> CNN / Vision Transformer
- Text / Sequences -> Transformer (Attention)`,
      explanation:
        "Matching model inductive bias to data structure reduces required data and improves accuracy.",
    },
    commonMistakes: [
      "Using a massive deep network on small tabular data where simpler ML baselines outperform.",
      "Ignoring input image normalization (e.g. scaling pixel values [0, 255] -> [0, 1]).",
    ],
    keyTakeaways: [
      "CNNs share local spatial filters; Transformers relate all tokens via attention.",
      "Always normalize inputs consistently between training and inference.",
    ],
  },

  // ── TensorFlow (3) ────────────────────────────────────────────────────────
  {
    id: "tf-tensors-operations",
    skillSlug: "tensorflow",
    title: "Tensors, Shapes & Data Types in TensorFlow",
    explanation:
      "A TensorFlow tf.Tensor is an immutable multi-dimensional array with a static/dynamic shape and uniform dtype (typically float32 for neural networks) that can run on CPUs or GPUs.",
    keyConcepts: [
      "Rank 0 (scalar), Rank 1 (vector), Rank 2 (matrix), Rank N (tensor)",
      "Always verify tensor.shape and tensor.dtype before feeding models",
      "Use tf.float32 for weights/activations and tf.int32/int64 for integer labels",
      "tf.data.Dataset builds efficient batched and prefetched input pipelines",
    ],
    syntaxOrFormulas: {
      label: "Creating & Inspecting Tensors",
      language: "python",
      code: `import tensorflow as tf

x = tf.constant([[1.0, 2.0], [3.0, 4.0]], dtype=tf.float32)
print(x.shape, x.dtype)   # (2, 2) <dtype: 'float32'>`,
    },
    example: {
      title: "Batching & Prefetching with tf.data",
      language: "python",
      code: `ds = (
    tf.data.Dataset.from_tensor_slices((X_train, y_train))
    .shuffle(1024)
    .batch(32)
    .prefetch(tf.data.AUTOTUNE)
)`,
      explanation:
        "prefetch(AUTOTUNE) prepares the next batch on CPU while the current batch trains on the accelerator.",
    },
    commonMistakes: [
      "Passing unbatched 1D vectors into Keras layers expecting (batch_size, features).",
      "Mixing float64 NumPy arrays with float32 TensorFlow layers without casting.",
    ],
    keyTakeaways: [
      "Keep batch dimension as axis 0: (batch, ...).",
      "Use tf.data.Dataset for shuffling, batching, and prefetching.",
    ],
  },
  {
    id: "tf-keras-sequential-functional",
    skillSlug: "tensorflow",
    title: "Building Models with Keras Sequential & Functional APIs",
    explanation:
      "Keras is TensorFlow's high-level API for composing neural networks. Sequential stacks linear layer lists cleanly, while the Functional API supports multi-input, multi-output, and residual skip connections.",
    keyConcepts: [
      "keras.Sequential([...]) for straightforward layer-by-layer stacks",
      "Functional API connects layers as callable tensors: y = Dense(64)(x)",
      "model.summary() verifies layer output shapes and parameter counts",
      "Match final layer activation and loss (e.g. SparseCategoricalCrossentropy(from_logits=True))",
    ],
    syntaxOrFormulas: {
      label: "Keras Sequential Classifier",
      language: "python",
      code: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(16,)),
    tf.keras.layers.Dense(64, activation="relu"),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(3),  # logits for 3 classes
])`,
    },
    example: {
      title: "Compiling with Optimizer, Loss & Metrics",
      language: "python",
      code: `model.compile(
    optimizer="adam",
    loss=tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True),
    metrics=["accuracy"],
)`,
      explanation:
        "Using from_logits=True with linear output units improves numerical stability compared to applying softmax twice.",
    },
    commonMistakes: [
      "Using from_logits=True on a final layer that already applies activation='softmax'.",
      "Using CategoricalCrossentropy (one-hot) when labels are integer class IDs (use SparseCategoricalCrossentropy).",
    ],
    keyTakeaways: [
      "Prefer from_logits=True with unactivated output logits for numerical stability.",
      "Inspect model.summary() before calling model.fit().",
    ],
  },
  {
    id: "tf-training-callbacks-export",
    skillSlug: "tensorflow",
    title: "Training, Callbacks & Saving Models",
    explanation:
      "model.fit() runs training and validation loops automatically. Callbacks like EarlyStopping and ModelCheckpoint guard against overfitting and persist the best model weights.",
    keyConcepts: [
      "Pass validation_data or validation_split to monitor generalization",
      "EarlyStopping(restore_best_weights=True) rolls back to lowest val_loss",
      "Save complete models in the modern .keras format via model.save('model.keras')",
      "Reload with tf.keras.models.load_model('model.keras') for inference",
    ],
    syntaxOrFormulas: {
      label: "Fit with EarlyStopping",
      language: "python",
      code: `early_stop = tf.keras.callbacks.EarlyStopping(
    monitor="val_loss", patience=3, restore_best_weights=True
)
history = model.fit(train_ds, validation_data=val_ds, epochs=30, callbacks=[early_stop])`,
    },
    example: {
      title: "Running Inference on Saved Model",
      language: "python",
      code: `model.save("classifier.keras")
loaded = tf.keras.models.load_model("classifier.keras")
probs = tf.nn.softmax(loaded.predict(X_sample), axis=-1)`,
      explanation:
        "Applying tf.nn.softmax at inference converts saved logit outputs into class probabilities.",
    },
    commonMistakes: [
      "Training for fixed 100 epochs without EarlyStopping, then exporting the overfitted final epoch.",
      "Forgetting to apply the exact same normalization layer or scaler during inference.",
    ],
    keyTakeaways: [
      "Always pair EarlyStopping with restore_best_weights=True.",
      "Bundle preprocessing layers inside the Keras model when possible.",
    ],
  },

  // ── Generative AI (3) ─────────────────────────────────────────────────────
  {
    id: "genai-llms-tokens",
    skillSlug: "generative-ai",
    title: "Large Language Models, Tokens & Context Windows",
    explanation:
      "Large Language Models (LLMs) predict the next token given preceding tokens inside a fixed context window. Understanding tokenization, temperature, and context limits is essential for reliable AI applications.",
    keyConcepts: [
      "Text is split into subword tokens (~4 characters in English on average)",
      "Context window bounds total input prompt + generated output tokens",
      "Temperature (0.0–1.0+) controls sampling randomness vs determinism",
      "System instructions guide role, format, and safety boundaries",
    ],
    syntaxOrFormulas: {
      label: "Next-Token Conditional Probability",
      language: "text",
      code: `P(t₁, t₂, ..., tₙ) = Π P(tᵢ | t₁, ..., tᵢ₋₁)`,
    },
    example: {
      title: "Choosing Temperature by Task",
      language: "text",
      code: `- Structured JSON extraction / classification -> temperature = 0.0–0.2
- Summarization / Q&A grounded in context    -> temperature = 0.2–0.4
- Creative brainstorming                     -> temperature = 0.7–0.9`,
      explanation:
        "Lower temperatures concentrate probability on top tokens, making outputs reproducible for engineering workflows.",
    },
    commonMistakes: [
      "Treating an LLM as a deterministic factual database instead of a probabilistic text generator.",
      "Exceeding the model's context limit, causing early instructions to be truncated.",
    ],
    keyTakeaways: [
      "Use low temperature for extraction, classification, and structured JSON.",
      "Keep prompts concise and budget tokens for both input and output.",
    ],
  },
  {
    id: "genai-prompting-structured",
    skillSlug: "generative-ai",
    title: "Prompt Engineering & Structured Outputs",
    explanation:
      "Clear prompts specify task, constraints, edge-case behavior, and output schema. Modern LLM APIs also support JSON schema enforcement so downstream code receives valid, parseable objects.",
    keyConcepts: [
      "Zero-shot prompting vs few-shot examples demonstrating exact format",
      "Explicitly instruct the model what to do when information is missing ('say Unknown')",
      "Structured JSON schemas prevent markdown wrapping or missing keys",
      "Validate every LLM JSON response in application code before using it",
    ],
    syntaxOrFormulas: {
      label: "Few-Shot & Schema Prompt Structure",
      language: "json",
      code: `{
  "role": "system",
  "instruction": "Extract skillSlug and difficulty as JSON. Return null if unknown."
}`,
    },
    example: {
      title: "Safe Parsing of Model JSON Output",
      language: "javascript",
      code: `function parseModelJson(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    return typeof parsed === "object" && parsed !== null ? parsed : null;
  } catch {
    return null;
  }
}`,
      explanation:
        "Even with structured output modes, wrapping JSON.parse in try/catch protects the application from partial or malformed responses.",
    },
    commonMistakes: [
      "Writing vague prompts without specifying output format or fallback behavior.",
      "Executing unvalidated model output directly in SQL queries or eval().",
    ],
    keyTakeaways: [
      "Provide concrete few-shot examples and explicit fallback rules.",
      "Always validate and sanitize LLM outputs at runtime boundaries.",
    ],
  },
  {
    id: "genai-embeddings-rag",
    skillSlug: "generative-ai",
    title: "Embeddings, Vector Search & RAG",
    explanation:
      "Retrieval-Augmented Generation (RAG) grounds LLM answers in up-to-date, private, or domain-specific documents by retrieving relevant chunks via vector embeddings before generating a response.",
    keyConcepts: [
      "Embeddings map text chunks into dense semantic vectors",
      "Chunking splits long documents into overlapping windows (e.g. 300–500 tokens)",
      "Top-k retrieval ranks chunks by cosine similarity to the query embedding",
      "Include source citations and evaluate faithfulness to retrieved context",
    ],
    syntaxOrFormulas: {
      label: "RAG Pipeline Flow",
      language: "text",
      code: `1. Index: Document -> Chunks -> Embedding Vectors -> Vector Store
2. Query: User Question -> Query Vector -> Top-k Chunks
3. Generate: System Prompt + Top-k Chunks + Question -> Grounded Answer`,
    },
    example: {
      title: "Grounding Prompt Template",
      language: "text",
      code: `Answer ONLY using the provided context excerpts.
If the context does not contain the answer, respond:
"Not covered in the provided documentation."`,
      explanation:
        "Constraining generation to retrieved excerpts dramatically reduces hallucinations and makes answers auditable.",
    },
    commonMistakes: [
      "Making chunks too tiny (losing context) or too huge (diluting vector similarity).",
      "Skipping retrieval evaluation and blaming the LLM when the wrong chunks were retrieved.",
    ],
    keyTakeaways: [
      "RAG solves knowledge freshness and grounding without retraining model weights.",
      "Evaluate retrieval quality (recall@k) separately from generation quality.",
    ],
  },

  // ── NumPy (3) ─────────────────────────────────────────────────────────────
  {
    id: "numpy-ndarrays-dtypes",
    skillSlug: "numpy",
    title: "NumPy ndarrays, Shapes & Vectorization",
    explanation:
      "NumPy's ndarray stores homogeneous numerical data in contiguous memory, enabling C-speed vectorized arithmetic across millions of elements without slow Python for-loops.",
    keyConcepts: [
      "Core attributes: arr.shape, arr.ndim, arr.dtype, arr.size",
      "Creation helpers: np.array(), np.zeros(), np.ones(), np.arange(), np.linspace()",
      "Vectorized operations (+, *, np.sqrt, np.exp) apply element-wise",
      "Explicit reshape(rows, cols) changes view shape without copying data when contiguous",
    ],
    syntaxOrFormulas: {
      label: "Vectorized Array Computation",
      language: "python",
      code: `import numpy as np

a = np.array([1.0, 2.0, 3.0], dtype=np.float32)
squared = a ** 2 + 1.0   # array([ 2.,  5., 10.], dtype=float32)`,
    },
    example: {
      title: "Z-Score Standardization in One Line",
      language: "python",
      code: `x = np.array([10.0, 20.0, 30.0, 40.0])
z = (x - x.mean()) / x.std()
# mean == 0.0, std == 1.0`,
      explanation:
        "Subtracting the scalar mean and dividing by scalar std runs in compiled C across the entire array.",
    },
    commonMistakes: [
      "Iterating over NumPy arrays with Python for loops instead of vectorized operations.",
      "Using reshape(-1) without verifying total element count matches.",
    ],
    keyTakeaways: [
      "Replace element-wise Python loops with vectorized NumPy expressions.",
      "Inspect .shape and .dtype whenever debugging array pipelines.",
    ],
  },
  {
    id: "numpy-slicing-masking",
    skillSlug: "numpy",
    title: "Indexing, Slicing & Boolean Masking",
    explanation:
      "NumPy supports multi-dimensional slicing and boolean masks to extract or update subsets of data cleanly. Note that basic slices return views (sharing memory), whereas boolean/fancy indexing returns copies.",
    keyConcepts: [
      "2D indexing: mat[row, col] and mat[:, 1] (all rows, column 1)",
      "Boolean masks: arr[arr > 0] selects matching elements",
      "Combine conditions with & (and), | (or), ~ (not) wrapped in parentheses",
      "Basic slices are views; call .copy() when you need an independent array",
    ],
    syntaxOrFormulas: {
      label: "2D Slicing & Boolean Filtering",
      language: "python",
      code: `scores = np.array([45, 72, 88, 61, 95])
passing = scores[(scores >= 70) & (scores < 90)]   # array([72, 88])`,
    },
    example: {
      title: "Clamping Outliers with np.where",
      language: "python",
      code: `vals = np.array([-5, 10, 150, 40])
clean = np.where(vals < 0, 0, vals)   # array([  0,  10, 150,  40])`,
      explanation:
        "np.where(condition, if_true, if_false) performs vectorized conditional replacement cleanly.",
    },
    commonMistakes: [
      "Using Python 'and'/'or' instead of '&'/'|' on boolean NumPy arrays (raises ValueError).",
      "Mutating a sliced view unintentionally and altering the original array.",
    ],
    keyTakeaways: [
      "Always wrap each boolean condition in parentheses when combining with & or |.",
      "Use .copy() when modifying a slice that must not affect the source array.",
    ],
  },
  {
    id: "numpy-broadcasting-axes",
    skillSlug: "numpy",
    title: "Broadcasting & Axis Aggregations",
    explanation:
      "Broadcasting allows NumPy to perform arithmetic on arrays of different shapes by virtually expanding dimensions of size 1, while axis parameters control whether aggregations collapse rows or columns.",
    keyConcepts: [
      "Broadcasting compares shapes right-to-left: dimensions match if equal or one is 1",
      "axis=0 aggregates down rows (one result per column)",
      "axis=1 aggregates across columns (one result per row)",
      "keepdims=True preserves rank so results broadcast cleanly back onto the input",
    ],
    syntaxOrFormulas: {
      label: "Column-Wise Mean Centering",
      language: "python",
      code: `X = np.array([[1.0, 10.0], [3.0, 20.0], [5.0, 30.0]])  # shape (3, 2)
col_means = X.mean(axis=0, keepdims=True)                 # shape (1, 2)
centered = X - col_means                                  # shape (3, 2)`,
    },
    example: {
      title: "Row-Wise Probability Normalization",
      language: "python",
      code: `counts = np.array([[2.0, 2.0], [1.0, 3.0]])
probs = counts / counts.sum(axis=1, keepdims=True)
# array([[0.5, 0.5], [0.25, 0.75]])`,
      explanation:
        "keepdims=True keeps shape (2, 1) so dividing (2, 2) by (2, 1) normalizes each row accurately.",
    },
    commonMistakes: [
      "Forgetting keepdims=True when dividing a 2D matrix by row sums (causing wrong column-wise broadcasting!).",
      "Mixing up axis=0 (down rows) and axis=1 (across columns).",
    ],
    keyTakeaways: [
      "Use keepdims=True whenever broadcasting a reduction back onto the original tensor.",
      "Verify shapes right-to-left before relying on broadcasting.",
    ],
  },

  // ── Pandas (3) ────────────────────────────────────────────────────────────
  {
    id: "pandas-series-dataframes",
    skillSlug: "pandas",
    title: "Series, DataFrames & loc/iloc Selection",
    explanation:
      "Pandas builds tabular data structures on top of NumPy: a Series is a labeled 1D column, and a DataFrame is a 2D table with typed columns and row index labels.",
    keyConcepts: [
      "Load datasets with pd.read_csv() and inspect via .head(), .info(), .describe()",
      "df.loc[row_label, col_label] selects by label (inclusive end)",
      "df.iloc[row_pos, col_pos] selects by 0-based integer position (exclusive end)",
      "Filter rows with boolean Series: df[df['score'] >= 80]",
    ],
    syntaxOrFormulas: {
      label: "Label vs Position Indexing",
      language: "python",
      code: `import pandas as pd

df = pd.DataFrame({"skill": ["Python", "SQL"], "hours": [20, 12]})
high = df.loc[df["hours"] >= 15, ["skill", "hours"]]`,
    },
    example: {
      title: "Avoiding Chained Assignment Warnings",
      language: "python",
      code: `# Good: single .loc assignment
df.loc[df["hours"] < 0, "hours"] = 0`,
      explanation:
        "Assigning via df.loc[mask, col] = val modifies the DataFrame directly instead of an ambiguous chained slice copy.",
    },
    commonMistakes: [
      "Using df[df['a'] > 0]['b'] = 1 (chained indexing) which may fail silently on a copy.",
      "Confusing .loc (label-based) with .iloc (integer-position-based).",
    ],
    keyTakeaways: [
      "Always inspect .info() and .isna().sum() after loading a dataset.",
      "Use .loc for label filtering/assignment and .iloc for positional slicing.",
    ],
  },
  {
    id: "pandas-cleaning-missing",
    skillSlug: "pandas",
    title: "Data Cleaning, Missing Values & Type Casting",
    explanation:
      "Real-world datasets contain missing values (NaN/None), duplicate rows, whitespace, and string-encoded dates or numbers. Clean preparation prevents downstream analysis and ML errors.",
    keyConcepts: [
      "Detect missingness with df.isna().sum() and duplicates with df.duplicated().sum()",
      "Handle missing data explicitly: df.dropna(subset=[...]) or df.fillna(...)",
      "Convert types cleanly with pd.to_numeric(..., errors='coerce') and pd.to_datetime()",
      "Normalize string columns using vectorized .str.strip().str.lower()",
    ],
    syntaxOrFormulas: {
      label: "Safe Type Coercion & Imputation",
      language: "python",
      code: `df["duration_min"] = pd.to_numeric(df["duration_min"], errors="coerce")
df["duration_min"] = df["duration_min"].fillna(df["duration_min"].median())`,
    },
    example: {
      title: "Deduplicating Records Deterministically",
      language: "python",
      code: `df = df.sort_values("updated_at").drop_duplicates(subset=["user_id"], keep="last")`,
      explanation:
        "Sorting before drop_duplicates(keep='last') guarantees the most recent record for each user is retained.",
    },
    commonMistakes: [
      "Dropping all rows with df.dropna() blindly when only one optional column has nulls.",
      "Imputing missing values using test-set statistics before train/test splitting.",
    ],
    keyTakeaways: [
      "Audit missingness and duplicates before aggregating or modeling.",
      "Use errors='coerce' so malformed strings become explicit NaN values instead of crashing.",
    ],
  },
  {
    id: "pandas-groupby-merge",
    skillSlug: "pandas",
    title: "GroupBy Aggregations & Merging Tables",
    explanation:
      "Pandas groupby() implements split-apply-combine for segment metrics, while pd.merge() joins related DataFrames using SQL-style join keys.",
    keyConcepts: [
      "Named aggregations: df.groupby('cat').agg(total=('id', 'count'), avg=('score', 'mean'))",
      "pd.merge(left, right, on='key', how='left') preserves all left rows",
      "Check row counts before and after merge() to catch accidental many-to-many blowups",
      "validate='many_to_one' in pd.merge() enforces expected key uniqueness",
    ],
    syntaxOrFormulas: {
      label: "Named GroupBy & Validated Merge",
      language: "python",
      code: `summary = df.groupby("domain", as_index=False).agg(
    skill_count=("slug", "count"),
    avg_lessons=("lessons", "mean"),
)`,
    },
    example: {
      title: "Joining Users with Attempts Safely",
      language: "python",
      code: `merged = pd.merge(
    attempts_df,
    users_df[["user_id", "name"]],
    on="user_id",
    how="left",
    validate="many_to_one",
)`,
      explanation:
        "validate='many_to_one' raises an immediate error if users_df unexpectedly contains duplicate user_id rows.",
    },
    commonMistakes: [
      "Merging on non-unique keys without checking row count growth.",
      "Forgetting as_index=False or .reset_index() when downstream code expects columns instead of a MultiIndex.",
    ],
    keyTakeaways: [
      "Use named .agg(...) for self-documenting summary tables.",
      "Always pass validate= to pd.merge() when key cardinality is known.",
    ],
  },

  // ── Matplotlib (3) ────────────────────────────────────────────────────────
  {
    id: "matplotlib-figure-axes",
    skillSlug: "matplotlib",
    title: "The Object-Oriented API: Figure & Axes",
    explanation:
      "Matplotlib's object-oriented interface separates the overall Figure canvas from individual Axes plot areas. Using fig, ax = plt.subplots() gives explicit control over titles, labels, and multi-panel layouts.",
    keyConcepts: [
      "Figure is the outer container; Axes is the individual coordinate plot",
      "Prefer fig, ax = plt.subplots() over implicit global plt.* state",
      "Always set descriptive ax.set_title(), ax.set_xlabel(), ax.set_ylabel()",
      "Include units on axis labels and call plt.tight_layout() to prevent clipping",
    ],
    syntaxOrFormulas: {
      label: "Explicit Figure & Axes Setup",
      language: "python",
      code: `import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(7, 4))
ax.plot([1, 2, 3], [10, 22, 35], marker="o", label="Hours")
ax.set_title("Weekly Learning Hours")
ax.set_xlabel("Week")
ax.set_ylabel("Hours")
ax.legend()`,
    },
    example: {
      title: "Saving High-Resolution Figures Cleanly",
      language: "python",
      code: `fig.tight_layout()
fig.savefig("weekly_hours.png", dpi=150, bbox_inches="tight")
plt.close(fig)`,
      explanation:
        "Calling plt.close(fig) after saving frees figure memory when generating charts in loops or scripts.",
    },
    commonMistakes: [
      "Mixing global plt.xlabel() calls inconsistently with multi-subplot Axes objects.",
      "Omitting axis units or legend labels on multi-series plots.",
    ],
    keyTakeaways: [
      "Use fig, ax = plt.subplots() consistently for clean, maintainable plots.",
      "Label every axis with clear names and units.",
    ],
  },
  {
    id: "matplotlib-chart-selection",
    skillSlug: "matplotlib",
    title: "Choosing & Building Exploratory Chart Types",
    explanation:
      "Effective exploratory data analysis matches chart geometry to variable type: line charts for ordered trends, bar charts for category comparisons, histograms for single-variable distributions, and scatter plots for bivariate relationships.",
    keyConcepts: [
      "ax.plot(): continuous trends over time or epochs",
      "ax.bar() / ax.barh(): comparing discrete categories (barh for long labels)",
      "ax.hist(x, bins=...): inspecting distribution shape, skew, and outliers",
      "ax.scatter(x, y, alpha=0.6): visualizing correlation and clusters",
    ],
    syntaxOrFormulas: {
      label: "Histogram & Scatter Comparison",
      language: "python",
      code: `ax.hist(scores, bins=20, edgecolor="white")
ax.axvline(scores.mean(), color="red", linestyle="--", label="Mean")`,
    },
    example: {
      title: "Horizontal Bar Chart for Readable Category Labels",
      language: "python",
      code: `domains = ["Web Dev", "Software Dev", "Data Science", "AI"]
counts = [12, 8, 7, 6]
fig, ax = plt.subplots()
ax.barh(domains, counts)
ax.invert_yaxis()  # highest count at top`,
      explanation:
        "Horizontal bars prevent overlapping category names and invert_yaxis() keeps the top-ranked item first.",
    },
    commonMistakes: [
      "Using line plots for unordered categorical variables.",
      "Using too few or too many histogram bins, hiding bimodal or skewed patterns.",
    ],
    keyTakeaways: [
      "Choose chart types based on data semantics (trend vs category vs distribution vs correlation).",
      "Use alpha transparency on dense scatter plots to reveal overplotting.",
    ],
  },
  {
    id: "matplotlib-subplots-styling",
    skillSlug: "matplotlib",
    title: "Subplots, Grids & Visual Clarity",
    explanation:
      "Multi-panel subplot grids compare related distributions or training curves side by side on shared scales. Restraint in colors, gridlines, and annotations keeps insights immediately scannable.",
    keyConcepts: [
      "plt.subplots(nrows, ncols, sharex=True/sharey=True) aligns scales across panels",
      "Remove visual clutter with subtle alpha grids: ax.grid(True, alpha=0.25)",
      "Use colorblind-safe palettes and direct annotations for key thresholds",
      "Keep y-axes starting at 0 on bar charts so bar lengths stay honest",
    ],
    syntaxOrFormulas: {
      label: "Side-by-Side Subplots",
      language: "python",
      code: `fig, axes = plt.subplots(1, 2, figsize=(10, 4), sharey=True)
axes[0].plot(epochs, train_loss, label="Train")
axes[1].plot(epochs, val_loss, label="Validation")`,
    },
    example: {
      title: "Adding Direct Threshold Annotations",
      language: "python",
      code: `ax.axhline(70, linestyle=":", color="gray")
ax.text(0, 72, "Passing Threshold (70%)", fontsize=9)`,
      explanation:
        "Reference lines with short text labels communicate passing criteria without forcing readers to guess from tick marks.",
    },
    commonMistakes: [
      "Truncating bar chart y-axes above 0, exaggerating small differences.",
      "Comparing two subplots with different y-axis limits without noting it.",
    ],
    keyTakeaways: [
      "Use sharey=True / sharex=True when comparing panels side by side.",
      "Keep bar chart baselines at zero for honest visual proportions.",
    ],
  },

  // ── Statistics (3) ────────────────────────────────────────────────────────
  {
    id: "stats-descriptive-spread",
    skillSlug: "statistics",
    title: "Center, Spread & Robust Summary Statistics",
    explanation:
      "Descriptive statistics summarize a dataset's typical value (center) and variability (spread). Choosing between mean/standard deviation and median/IQR depends on whether the distribution is symmetric or skewed by outliers.",
    keyConcepts: [
      "Mean (μ = Σxᵢ/n) is sensitive to extreme outliers; Median (50th percentile) is robust",
      "Variance σ² = (1/n) Σ(xᵢ - μ)²; Standard Deviation σ = sqrt(σ²)",
      "Sample variance divides by (n - 1) (Bessel's correction) for unbiased estimation",
      "Interquartile Range (IQR = Q3 - Q1) pairs naturally with Median on skewed data",
    ],
    syntaxOrFormulas: {
      label: "Sample Mean, Variance & IQR",
      language: "text",
      code: `x̄ = (1/n) Σ xᵢ
s² = (1/(n-1)) Σ (xᵢ - x̄)²
IQR = Q3 - Q1`,
    },
    example: {
      title: "Why Median Beats Mean for Skewed Times",
      language: "python",
      code: `import statistics as stats

times = [10, 12, 11, 13, 14, 180]  # one 3-hour outlier
print(round(stats.mean(times), 1))    # 40.0 (pulled up by outlier)
print(stats.median(times))            # 12.5 (representative typical time)`,
      explanation:
        "A single extreme session inflates the mean to 40.0, whereas the median (12.5) reflects typical user behavior.",
    },
    commonMistakes: [
      "Reporting mean ± standard deviation without checking for strong skew or outliers.",
      "Confusing correlation (r) with causation.",
    ],
    keyTakeaways: [
      "Always pair center with spread (Mean + SD for symmetric data; Median + IQR for skewed data).",
      "Inspect histograms before choosing summary metrics.",
    ],
  },
  {
    id: "stats-distributions-clt",
    skillSlug: "statistics",
    title: "Probability Distributions, CLT & Confidence Intervals",
    explanation:
      "Probability distributions model random variation. The Central Limit Theorem (CLT) shows that sample means approach a normal distribution as sample size grows, enabling confidence intervals around population estimates.",
    keyConcepts: [
      "Normal distribution N(μ, σ²): ~68% within ±1σ, ~95% within ±2σ",
      "Binomial distribution models counts of successes in n independent trials",
      "Standard Error of the Mean: SE = s / sqrt(n)",
      "95% Confidence Interval (large n): x̄ ± 1.96 · (s / sqrt(n))",
    ],
    syntaxOrFormulas: {
      label: "Standard Error & 95% CI",
      language: "text",
      code: `SE = s / sqrt(n)
CI_95 ≈ x̄ ± 1.96 * SE`,
    },
    example: {
      title: "Computing a 95% Confidence Interval",
      language: "python",
      code: `import math

mean, s, n = 78.0, 12.0, 100
se = s / math.sqrt(n)            # 1.2
ci_low, ci_high = mean - 1.96 * se, mean + 1.96 * se  # (75.65, 80.35)`,
      explanation:
        "Increasing sample size n by 4x halves the Standard Error and narrows the confidence interval.",
    },
    commonMistakes: [
      "Interpreting a 95% CI as '95% of individual data points lie in this range' (it bounds the population mean, not individual points).",
      "Ignoring non-random sampling bias (large n cannot fix a biased sample).",
    ],
    keyTakeaways: [
      "Standard error shrinks with 1 / sqrt(n).",
      "Confidence intervals communicate estimate precision better than single point estimates.",
    ],
  },
  {
    id: "stats-hypothesis-ab-testing",
    skillSlug: "statistics",
    title: "Hypothesis Testing, p-Values & A/B Experiments",
    explanation:
      "Hypothesis testing evaluates whether an observed difference between groups (such as Control vs Variant in an A/B test) is unlikely to be explained by random chance alone.",
    keyConcepts: [
      "Null hypothesis H₀ (no effect/difference) vs Alternative hypothesis H₁",
      "p-value: probability of seeing data at least this extreme assuming H₀ is true",
      "Significance threshold α (commonly 0.05): reject H₀ if p < α",
      "Statistical significance != practical significance (always check effect size)",
    ],
    syntaxOrFormulas: {
      label: "Two-Sample Difference & Error Types",
      language: "text",
      code: `Type I Error (False Positive): Reject H₀ when H₀ is true (rate = α)
Type II Error (False Negative): Fail to reject H₀ when H₁ is true (rate = β)
Statistical Power = 1 - β`,
    },
    example: {
      title: "Reading an A/B Test Result Responsibly",
      language: "text",
      code: `Variant conversion: 12.4% vs Control: 12.1% (n = 50,000 per group)
p-value = 0.03 (< 0.05) -> Statistically significant
Absolute lift = +0.3 percentage points -> Evaluate if lift justifies engineering cost.`,
      explanation:
        "With huge sample sizes, tiny differences can produce p < 0.05; always weigh effect size and confidence intervals.",
    },
    commonMistakes: [
      "Peeking at A/B test p-values daily and stopping as soon as p < 0.05 (inflates false positives).",
      "Interpreting p = 0.03 as 'a 3% chance H₀ is true'.",
    ],
    keyTakeaways: [
      "Pre-specify sample size, primary metric, and α before starting an experiment.",
      "Report effect size and confidence interval alongside every p-value.",
    ],
  },
];
