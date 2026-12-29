export interface BlogPostMeta {
  repo: string;
  path: string; // empty string = root README
  tags: string[];
  topic: string;
}

/**
 * Static config mapping each README path to its metadata.
 * - repo: GitHub repository name (e.g., "dlh-machine_learning")
 * - path: directory path within repo ("" = root README)
 * - tags: 5-6 descriptive keywords
 * - topic: broader category for grouping
 *
 * Remote DLH/Holberton curriculum posts have been unpublished and archived below.
 */
export const BLOG_POSTS_CONFIG: Record<string, BlogPostMeta> = {};

/**
 * Archived remote DLH/Holberton blog post entries (unpublished from live site).
 * Preserved here for reference; not fetched, built, indexed, or routed.
 */
const ARCHIVED_BLOG_POSTS_CONFIG: Record<string, BlogPostMeta> = {
  // ── dlh-machine_learning ──────────────────────────────────

  "dlh-machine-learning": {
    repo: "dlh-machine_learning",
    path: "",
    tags: ["Machine Learning", "Math", "Python", "NumPy", "SQL", "Data Engineering"],
    topic: "Machine Learning",
  },
  "math": {
    repo: "dlh-machine_learning",
    path: "math",
    tags: ["Math", "Linear Algebra", "NumPy", "Python", "Matrices", "Foundations"],
    topic: "Math",
  },
  "math-linear-algebra": {
    repo: "dlh-machine_learning",
    path: "math/linear_algebra",
    tags: ["Linear Algebra", "Matrices", "NumPy", "Python", "Vectors", "Operations"],
    topic: "Math",
  },
  "math-advanced-linear-algebra": {
    repo: "dlh-machine_learning",
    path: "math/advanced_linear_algebra",
    tags: ["Advanced Linear Algebra", "Eigenvalues", "Determinants", "Matrices", "NumPy", "Python"],
    topic: "Math",
  },
  "math-probability": {
    repo: "dlh-machine_learning",
    path: "math/probability",
    tags: ["Probability", "Statistics", "Distributions", "Binomial", "Normal", "Python"],
    topic: "Math",
  },
  "math-bayesian-prob": {
    repo: "dlh-machine_learning",
    path: "math/bayesian_prob",
    tags: ["Bayesian", "Probability", "Statistics", "Posterior", "Likelihood", "NumPy"],
    topic: "Math",
  },
  "math-calculus": {
    repo: "dlh-machine_learning",
    path: "math/calculus",
    tags: ["Calculus", "Derivatives", "Integrals", "Math", "Python", "Polynomials"],
    topic: "Math",
  },
  "math-plotting": {
    repo: "dlh-machine_learning",
    path: "math/plotting",
    tags: ["Plotting", "Matplotlib", "Visualization", "Python", "PCA", "Charts"],
    topic: "Math",
  },
  "math-multivariate-prob": {
    repo: "dlh-machine_learning",
    path: "math/multivariate_prob",
    tags: ["Multivariate", "Statistics", "Covariance", "Correlation", "Normal Distribution", "NumPy"],
    topic: "Math",
  },
  "pipeline": {
    repo: "dlh-machine_learning",
    path: "pipeline",
    tags: ["Data Engineering", "SQL", "Databases", "Pipeline", "CRUD", "MySQL"],
    topic: "Data Engineering",
  },
  "pipeline-databases": {
    repo: "dlh-machine_learning",
    path: "pipeline/databases",
    tags: ["SQL", "MongoDB", "Databases", "CRUD", "MySQL", "PyMongo"],
    topic: "Data Engineering",
  },
  "pipeline-pandas": {
    repo: "dlh-machine_learning",
    path: "pipeline/pandas",
    tags: ["Pandas", "DataFrames", "Cleaning", "Time Series", "Visualization", "NumPy"],
    topic: "Data Engineering",
  },
  "unsupervised-clustering": {
    repo: "dlh-machine_learning",
    path: "unsupervised_learning/clustering",
    tags: ["Clustering", "K-Means", "Gaussian Mixture Models", "EM Algorithm", "Unsupervised", "NumPy"],
    topic: "Machine Learning",
  },
  "unsupervised-dimensionality-reduction": {
    repo: "dlh-machine_learning",
    path: "unsupervised_learning/dimensionality_reduction",
    tags: ["Dimensionality Reduction", "PCA", "t-SNE", "SVD", "Unsupervised", "NumPy"],
    topic: "Machine Learning",
  },

  // ── dlh-higher_level_programming ──────────────────────────

  "dlh-higher-level-programming": {
    repo: "dlh-higher_level_programming",
    path: "",
    tags: ["Python", "Programming", "OOP", "Data Structures", "Algorithms", "Curriculum"],
    topic: "Python",
  },
  "python-hello-world": {
    repo: "dlh-higher_level_programming",
    path: "python-hello_world",
    tags: ["Python", "Basics", "Strings", "Programming", "Formatting", "Introduction"],
    topic: "Python",
  },
  "python-data-structures": {
    repo: "dlh-higher_level_programming",
    path: "python-data_structures",
    tags: ["Python", "Data Structures", "Lists", "Tuples", "Programming", "Algorithms"],
    topic: "Python",
  },
  "python-if-else-loops-functions": {
    repo: "dlh-higher_level_programming",
    path: "python-if_else_loops_functions",
    tags: ["Python", "Control Flow", "Loops", "Functions", "Conditionals", "Programming"],
    topic: "Python",
  },
  "python-import-modules": {
    repo: "dlh-higher_level_programming",
    path: "python-import_modules",
    tags: ["Python", "Modules", "Imports", "Programming", "Code Organization", "sys"],
    topic: "Python",
  },
  "python-classes": {
    repo: "dlh-higher_level_programming",
    path: "python-classes",
    tags: ["Python", "OOP", "Classes", "Objects", "Programming", "Encapsulation"],
    topic: "Python",
  },
  "python-more-classes": {
    repo: "dlh-higher_level_programming",
    path: "python-more_classes",
    tags: ["Python", "OOP", "Classes", "Inheritance", "Dunder Methods", "Programming"],
    topic: "Python",
  },
  "python-exceptions": {
    repo: "dlh-higher_level_programming",
    path: "python-exceptions",
    tags: ["Python", "Exception Handling", "Error Management", "try/except", "finally", "Programming"],
    topic: "Python",
  },
  "python-input-output": {
    repo: "dlh-higher_level_programming",
    path: "python-input_output",
    tags: ["Python", "I/O", "JSON", "File Handling", "Serialization", "Programming"],
    topic: "Python",
  },
  "python-more-data-structures": {
    repo: "dlh-higher_level_programming",
    path: "python-more_data_structures",
    tags: ["Python", "Sets", "Dictionaries", "Data Structures", "Functional Programming", "lambda"],
    topic: "Python",
  },
  "python-serialization": {
    repo: "dlh-higher_level_programming",
    path: "python-serialization",
    tags: ["Python", "Serialization", "JSON", "Pickle", "XML", "CSV"],
    topic: "Python",
  },

  // ── dlh-shell ─────────────────────────────────────────────

  "dlh-shell": {
    repo: "dlh-shell",
    path: "",
    tags: ["Shell", "Linux", "Permissions", "Bash", "Command Line", "System"],
    topic: "Shell",
  },
  "dlh-shell-permissions": {
    repo: "dlh-shell",
    path: "permissions",
    tags: ["Shell", "Linux", "Permissions", "chmod", "chown", "Bash"],
    topic: "Shell",
  },

  // ── DLH-AI-Academy ────────────────────────────────────────

  "beatrec-music-recommender": {
    repo: "DLH-AI-Academy",
    path: "Course 3 - BY/app_v2",
    tags: ["AI", "Music", "Recommendation", "Machine Learning", "Embeddings", "Flask"],
    topic: "AI & ML",
  },

  // ── dlh-modern_ai ──────────────────────────────────────────

  "machine-learning-tree-models": {
    repo: "dlh-modern_ai",
    path: "machine_learning/tree_models",
    tags: ["Decision Trees", "Random Forest", "Boosting", "XGBoost", "scikit-learn", "Ensemble"],
    topic: "Machine Learning",
  },
  "data-analysis-data-preparation-visualization": {
    repo: "dlh-modern_ai",
    path: "data_analysis/data_preparation_visualization",
    tags: ["Data Preparation", "Visualization", "Cleaning", "Feature Engineering", "pandas", "Seaborn"],
    topic: "Data Analysis",
  },
  "machine-learning-linear-models": {
    repo: "dlh-modern_ai",
    path: "machine_learning/linear_models",
    tags: ["Linear Regression", "Ridge", "Lasso", "Logistic Regression", "SVM", "SHAP"],
    topic: "Machine Learning",
  },
  "data-analysis-web-scraping": {
    repo: "dlh-modern_ai",
    path: "data_analysis/web_scraping",
    tags: ["Web Scraping", "BeautifulSoup", "Requests", "Data Analysis"],
    topic: "Data Analysis",
  },
};

void ARCHIVED_BLOG_POSTS_CONFIG;
