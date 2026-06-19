/* ===== The full curriculum. ready:true = written; false = coming soon. ===== */
const CURRICULUM = [
  { m: "Module 0 · Orientation", lessons: [
    { t: "How to use this guide", f: "0-1-how-to-use.html", ready: true },
    { t: "AI vs ML vs Deep Learning vs Data Science", f: "0-2-ai-ml-dl.html", ready: true },
    { t: "Set up your tools (Python, venv, Jupyter, VS Code)", f: "0-3-setup.html", ready: true },
  ]},
  { m: "Module 1 · Python for ML", lessons: [
    { t: "Python essentials", f: "1-1-python-essentials.html", ready: true },
    { t: "Data structures & comprehensions", f: "1-2-data-structures.html", ready: true },
    { t: "Functions, OOP & clean code", f: "1-3-functions-oop.html", ready: true },
    { t: "NumPy deep dive", f: "1-4-numpy.html", ready: true },
    { t: "Pandas deep dive", f: "1-5-pandas.html", ready: true },
    { t: "Visualization (Matplotlib & Seaborn)", f: "1-6-visualization.html", ready: true },
  ]},
  { m: "Module 2 · Math for ML", lessons: [
    { t: "Linear algebra", f: "2-1-linear-algebra.html", ready: true },
    { t: "Calculus & gradients", f: "2-2-calculus.html", ready: true },
    { t: "Probability", f: "2-3-probability.html", ready: true },
    { t: "Statistics", f: "2-4-statistics.html", ready: true },
    { t: "Optimization & gradient descent", f: "2-5-optimization.html", ready: true },
  ]},
  { m: "Module 3 · Data & preprocessing", lessons: [
    { t: "The end-to-end ML workflow", f: "3-1-workflow.html", ready: true },
    { t: "Data cleaning & missing values", f: "3-2-cleaning.html", ready: true },
    { t: "Feature engineering, scaling & encoding", f: "3-3-features.html", ready: true },
    { t: "Exploratory data analysis (EDA)", f: "3-4-eda.html", ready: true },
    { t: "Train/test split & data leakage", f: "3-5-splitting.html", ready: true },
  ]},
  { m: "Module 4 · Classical ML", lessons: [
    { t: "Linear & logistic regression", f: "4-1-regression.html", ready: true },
    { t: "k-Nearest Neighbours", f: "4-2-knn.html", ready: true },
    { t: "Decision trees & random forests", f: "4-3-trees.html", ready: true },
    { t: "Support Vector Machines", f: "4-4-svm.html", ready: true },
    { t: "Naive Bayes", f: "4-5-naive-bayes.html", ready: true },
    { t: "Gradient boosting (XGBoost/LightGBM)", f: "4-6-boosting.html", ready: true },
    { t: "k-Means clustering", f: "4-7-kmeans.html", ready: true },
    { t: "PCA & dimensionality reduction", f: "4-8-pca.html", ready: true },
    { t: "Metrics & model evaluation", f: "4-9-metrics.html", ready: true },
    { t: "Bias–variance, regularization & tuning", f: "4-10-tuning.html", ready: true },
  ]},
  { m: "Module 5 · Deep Learning", lessons: [
    { t: "Neural network fundamentals", f: "5-1-nn-basics.html", ready: true },
    { t: "Activations, losses & optimizers", f: "5-2-activations.html", ready: true },
    { t: "Backpropagation explained", f: "5-3-backprop.html", ready: true },
    { t: "Building networks in PyTorch", f: "5-4-pytorch.html", ready: true },
    { t: "CNNs for computer vision", f: "5-5-cnn.html", ready: true },
    { t: "RNNs & LSTMs for sequences", f: "5-6-rnn.html", ready: true },
    { t: "Regularization & transfer learning", f: "5-7-regularization.html", ready: true },
  ]},
  { m: "Module 6 · NLP", lessons: [
    { t: "Text preprocessing & representations", f: "6-1-text-prep.html", ready: true },
    { t: "Word & sentence embeddings", f: "6-2-embeddings.html", ready: true },
    { t: "Transformers & attention", f: "6-3-transformers.html", ready: true },
    { t: "Using pretrained models", f: "6-4-pretrained.html", ready: true },
  ]},
  { m: "Module 7 · LLMs & Generative AI", lessons: [
    { t: "How large language models work", f: "7-1-llms.html", ready: false },
    { t: "Prompt engineering", f: "7-2-prompting.html", ready: false },
    { t: "Embeddings & vector databases", f: "7-3-vector-db.html", ready: false },
    { t: "Retrieval-augmented generation (RAG)", f: "7-4-rag.html", ready: false },
    { t: "Fine-tuning & LoRA", f: "7-5-finetuning.html", ready: false },
    { t: "AI agents", f: "7-6-agents.html", ready: false },
    { t: "Diffusion models (image generation)", f: "7-7-diffusion.html", ready: false },
  ]},
  { m: "Module 8 · MLOps & deployment", lessons: [
    { t: "Saving & serving models", f: "8-1-serving.html", ready: false },
    { t: "Building an API with FastAPI", f: "8-2-fastapi.html", ready: false },
    { t: "Docker for ML", f: "8-3-docker.html", ready: false },
    { t: "Experiment tracking", f: "8-4-tracking.html", ready: false },
    { t: "Monitoring & data drift", f: "8-5-monitoring.html", ready: false },
    { t: "Deploying to the cloud", f: "8-6-cloud.html", ready: false },
  ]},
  { m: "Module 9 · Projects & career", lessons: [
    { t: "Portfolio projects that get noticed", f: "9-1-portfolio.html", ready: false },
    { t: "Competing on Kaggle", f: "9-2-kaggle.html", ready: false },
    { t: "Reading research papers", f: "9-3-papers.html", ready: false },
    { t: "Interview prep & next steps", f: "9-4-career.html", ready: false },
  ]},
];

/* flat ordered list of READY lessons (for prev/next + progress) */
const READY = CURRICULUM.flatMap(m => m.lessons).filter(l => l.ready);
const ALL = CURRICULUM.flatMap(m => m.lessons);

function curFile(){ const p = location.pathname.split("/").pop(); return p && p.length ? p : "index.html"; }
function isDone(f){ try { return localStorage.getItem("aiml_done_" + f) === "1"; } catch(e){ return false; } }
function setDone(f, v){ try { localStorage.setItem("aiml_done_" + f, v ? "1" : "0"); } catch(e){} }
function doneCount(){ return READY.filter(l => isDone(l.f)).length; }

/* ---- theme ---- */
function applyTheme(t){ document.documentElement.setAttribute("data-theme", t); var b=document.getElementById("themebtn"); if(b) b.textContent = t==="dark"?"☀ Light":"🌙 Dark"; try{localStorage.setItem("aiml_theme",t);}catch(e){} }
function initTheme(){ var t="light"; try{ t=localStorage.getItem("aiml_theme")||"light"; }catch(e){} applyTheme(t); }

/* ---- sidebar ---- */
function buildSidebar(){
  var el = document.getElementById("sidebar-nav"); if(!el) return;
  var here = curFile(); var html = "";
  CURRICULUM.forEach(function(mod){
    html += '<div class="mod-title">' + mod.m + '</div>';
    mod.lessons.forEach(function(l){
      if(l.ready){
        var active = l.f === here ? " active" : "";
        var tick = isDone(l.f) ? '<span class="tick">✓</span>' : '';
        html += '<a class="side-link'+active+'" href="'+l.f+'" data-t="'+l.t.toLowerCase()+'">'+l.t+tick+'</a>';
      } else {
        html += '<span class="side-link soon" data-t="'+l.t.toLowerCase()+'">'+l.t+'<span class="badge-soon">soon</span></span>';
      }
    });
  });
  el.innerHTML = html;
}

/* ---- homepage table of contents ---- */
function buildHomeTOC(){
  var el = document.getElementById("home-toc"); if(!el) return;
  var html = "";
  CURRICULUM.forEach(function(mod){
    var readyN = mod.lessons.filter(function(l){return l.ready;}).length;
    html += '<div class="modcard"><h3>'+mod.m+'</h3>';
    html += '<p class="mc-sub">'+mod.lessons.length+' lessons · '+readyN+' ready</p>';
    html += '<ul class="toc">';
    mod.lessons.forEach(function(l, i){
      var num = '<span class="n">'+String(i+1)+'</span>';
      if(l.ready){ html += '<li><a href="'+l.f+'">'+num+l.t+'</a></li>'; }
      else { html += '<li><span class="soon">'+num+l.t+' · soon</span></li>'; }
    });
    html += '</ul></div>';
  });
  el.innerHTML = html;
}

/* ---- prev/next pager ---- */
function buildPager(){
  var el = document.getElementById("pager"); if(!el) return;
  var here = curFile(); var idx = READY.findIndex(function(l){return l.f===here;});
  if(idx === -1) return;
  var prev = idx>0 ? READY[idx-1] : null;
  var next = idx<READY.length-1 ? READY[idx+1] : null;
  var html = "";
  html += prev ? '<a href="'+prev.f+'"><div class="dir">← Previous</div><div class="ttl">'+prev.t+'</div></a>' : '<a href="index.html"><div class="dir">← Home</div><div class="ttl">Curriculum</div></a>';
  html += next ? '<a class="next" href="'+next.f+'"><div class="dir">Next →</div><div class="ttl">'+next.t+'</div></a>' : '<a class="next" href="index.html"><div class="dir">Done →</div><div class="ttl">Back to home</div></a>';
  el.innerHTML = html;
}

/* ---- progress bar ---- */
function updateProgress(){
  var fill=document.getElementById("progfill"), txt=document.getElementById("progtxt");
  if(!fill) return;
  var pct = READY.length ? Math.round(doneCount()/READY.length*100) : 0;
  fill.style.width = pct + "%";
  if(txt) txt.textContent = doneCount() + "/" + READY.length + " done";
}

/* ---- per-lesson "mark complete" ---- */
function initDoneCheck(){
  var c = document.getElementById("done-check"); if(!c) return;
  var f = c.getAttribute("data-file") || curFile();
  c.checked = isDone(f);
  c.addEventListener("change", function(){ setDone(f, c.checked); updateProgress(); buildSidebar(); bindSearch(); });
}

/* ---- search filter ---- */
function bindSearch(){
  var s = document.getElementById("search"); if(!s) return;
  s.oninput = function(){
    var q = s.value.trim().toLowerCase();
    document.querySelectorAll("#sidebar-nav .side-link").forEach(function(a){
      var t = a.getAttribute("data-t")||"";
      a.style.display = (!q || t.indexOf(q)>-1) ? "" : "none";
    });
    document.querySelectorAll("#sidebar-nav .mod-title").forEach(function(m){ m.style.display = q ? "none" : ""; });
  };
}

/* ---- copy buttons ---- */
function bindCopy(){
  document.querySelectorAll(".copybtn").forEach(function(b){
    b.onclick = function(){
      var code = b.closest(".codebox").querySelector("code").innerText;
      navigator.clipboard.writeText(code).then(function(){ var o=b.textContent; b.textContent="Copied!"; setTimeout(function(){b.textContent=o;},1400); });
    };
  });
}

/* ---- hamburger (mobile) ---- */
function bindHamb(){
  var h=document.getElementById("hamb"); var sb=document.querySelector(".sidebar");
  if(h&&sb) h.onclick=function(){ sb.classList.toggle("open"); };
}

/* ===== Interview questions per topic (shown in the right sidebar) ===== */
var INTERVIEW = {
  "_default": [
    {q:"Supervised vs unsupervised learning?", a:"Supervised learns from labelled examples (inputs plus correct answers); unsupervised finds structure in unlabelled data."},
    {q:"What is overfitting and how do you prevent it?", a:"When a model memorises training data and fails on new data; fight it with more data, simpler models, regularization, cross-validation, and dropout."},
    {q:"Explain the bias–variance tradeoff.", a:"High bias underfits (too simple); high variance overfits (too sensitive to the training set). Good models balance the two."},
    {q:"Why split data into train and test sets?", a:"To measure how well the model generalises to unseen data, not how well it memorised."},
    {q:"What is data leakage?", a:"When information from the test set or the target sneaks into training, giving scores that look great but collapse in production."}
  ],
  "0-2-ai-ml-dl.html": [
    {q:"Difference between AI, ML, and deep learning?", a:"Nested: AI is any intelligent-seeming behaviour, ML learns rules from data, deep learning is ML using multi-layer neural networks."},
    {q:"When choose deep learning over classical ML?", a:"For images, audio, text, and very large datasets; classical models like gradient boosting often win on tabular and small data."},
    {q:"Name the three types of machine learning.", a:"Supervised (labelled), unsupervised (find structure), reinforcement (learn from rewards)."},
    {q:"More data or a better algorithm?", a:"Usually more and cleaner relevant data; data quality often beats a fancier algorithm."}
  ],
  "1-1-python-essentials.html": [
    {q:"Difference between == and =?", a:"= assigns a value to a variable; == compares two values for equality."},
    {q:"What does the modulo (%) operator do?", a:"Returns the remainder of a division; n % 2 == 0 tests whether n is even."},
    {q:"How does Python define code blocks?", a:"By indentation (4 spaces), not braces."},
    {q:"What is an f-string?", a:"A string prefixed with f that embeds variables directly inside curly braces."}
  ],
  "1-2-data-structures.html": [
    {q:"List vs tuple?", a:"Lists are mutable (changeable); tuples are immutable (fixed)."},
    {q:"When would you use a dictionary?", a:"When you look values up by a key/label rather than by position."},
    {q:"What is a list comprehension?", a:"A concise one-line way to build a list from an iterable, with optional filtering."},
    {q:"Why use a set?", a:"It stores unique items and offers very fast membership tests."}
  ],
  "1-3-functions-oop.html": [
    {q:"Difference between return and print?", a:"return hands a value back to the caller; print only displays text on screen."},
    {q:"What does self mean in a class?", a:"It refers to the specific object instance the method is called on."},
    {q:"What is a docstring?", a:"A short description in triple quotes of what a function or class does."},
    {q:"What happens when you call model.fit()?", a:"You call a method on an object created from a class — core object-oriented usage."}
  ],
  "1-4-numpy.html": [
    {q:"Why NumPy arrays over Python lists for math?", a:"Vectorised operations apply to the whole array at once in fast compiled code, far quicker than loops."},
    {q:"What does an array's shape tell you?", a:"Its dimensions as (rows, columns); most ML errors are shape mismatches."},
    {q:"What is broadcasting?", a:"NumPy stretching a smaller array to combine with a larger one, e.g. subtracting a row of means from every row."},
    {q:"Difference between axis=0 and axis=1?", a:"axis=0 aggregates down the rows (per column); axis=1 across the columns (per row)."}
  ],
  "1-5-pandas.html": [
    {q:"Series vs DataFrame?", a:"A Series is one labelled column; a DataFrame is a whole table of columns."},
    {q:"Difference between .loc and .iloc?", a:".loc selects by label/index; .iloc selects by integer position."},
    {q:"How do you handle missing values in pandas?", a:"Detect with isnull().sum(), then drop or fillna — median for numbers, mode for categories."},
    {q:"What does groupby do?", a:"Splits data into groups and computes a summary (mean, count, etc.) for each."}
  ],
  "1-6-visualization.html": [
    {q:"Which chart shows two numeric variables' relationship?", a:"A scatter plot."},
    {q:"Which chart shows one variable's distribution?", a:"A histogram (or a box plot for spread and outliers)."},
    {q:"What does a correlation heatmap show?", a:"How strongly numeric features move together, from -1 to +1."},
    {q:"Matplotlib vs Seaborn?", a:"Matplotlib gives low-level control; Seaborn builds on it for quick statistical plots from a DataFrame."}
  ],
  "2-1-linear-algebra.html": [
    {q:"What is a dot product and why does it matter?", a:"Element-wise multiply then sum into one number; a single neuron computes a dot product of inputs and weights."},
    {q:"Rule for multiplying two matrices?", a:"Inner dimensions must match: (m×n) times (n×p) gives (m×p)."},
    {q:"How is a dataset represented in linear algebra?", a:"As a matrix where rows are examples and columns are features."},
    {q:"Where are eigenvectors used in ML?", a:"In PCA, to find the directions of greatest variance for dimensionality reduction."}
  ],
  "2-2-calculus.html": [
    {q:"What is a derivative?", a:"The slope of a function: how its output changes when you nudge the input."},
    {q:"What is a gradient?", a:"A vector of partial derivatives pointing in the direction of steepest increase."},
    {q:"Which rule underlies backpropagation?", a:"The chain rule, which multiplies slopes through nested (layered) functions."},
    {q:"To minimise a loss, which way do you step?", a:"Opposite the gradient — downhill."}
  ],
  "2-3-probability.html": [
    {q:"State Bayes' theorem in words.", a:"It updates the probability of a hypothesis given evidence, combining how likely the evidence is with the prior probability."},
    {q:"What is conditional probability?", a:"P(A given B): the probability of A once we know B happened."},
    {q:"Why can a 99% accurate test still be wrong half the time?", a:"If the condition is rare, false positives from the large healthy group rival the true positives — the base rate dominates."},
    {q:"What two numbers describe a normal distribution?", a:"The mean (centre) and the standard deviation (spread)."}
  ],
  "2-4-statistics.html": [
    {q:"Mean vs median — when use which?", a:"Use the median for skewed data or outliers (the robust typical value); the mean is pulled by extremes."},
    {q:"What does standard deviation measure?", a:"The typical distance of values from the mean — the spread."},
    {q:"Does correlation imply causation?", a:"No — two things can move together due to a third cause; correlation never proves cause."},
    {q:"What is a p-value?", a:"The probability of a result this extreme by chance if there were truly no effect; small means likely real."}
  ],
  "2-5-optimization.html": [
    {q:"Write the gradient descent update rule.", a:"param = param − learning_rate × gradient."},
    {q:"What if the learning rate is too high or too low?", a:"Too high overshoots and may diverge; too low trains very slowly."},
    {q:"Batch vs stochastic vs mini-batch GD?", a:"They differ by how much data estimates each step: all data, one example, or a small batch (the practical default)."},
    {q:"What does Adam add?", a:"Adaptive per-parameter step sizes and momentum on top of mini-batch SGD."}
  ],
  "3-1-workflow.html": [
    {q:"Main stages of an ML project?", a:"Define problem, get data, clean, explore, split, train, evaluate, then deploy and monitor."},
    {q:"Which stage takes the most time?", a:"Data work (getting, cleaning, exploring) — roughly 70–80%."},
    {q:"Regression vs classification?", a:"Regression predicts a continuous number; classification predicts a category."},
    {q:"Why is the workflow iterative?", a:"Your first model is a baseline; you loop back to improve data, features, and models."}
  ],
  "3-2-cleaning.html": [
    {q:"How do you handle missing values?", a:"Drop (if rare), drop the column (if mostly empty), or impute — median for numbers, mode for categories."},
    {q:"Why remove duplicates before splitting?", a:"Otherwise the same row can land in both train and test, leaking the answer and inflating scores."},
    {q:"Mean vs median for imputation?", a:"Median is safer because outliers don't drag it around."},
    {q:"How can 'missingness' itself be useful?", a:"Add a flag column — the fact a value is missing can be predictive."}
  ],
  "3-3-features.html": [
    {q:"One-hot vs label encoding?", a:"One-hot for unordered categories (avoids a fake order); label/ordinal only for genuinely ordered ones."},
    {q:"Which models need feature scaling?", a:"Distance- and gradient-based (kNN, SVM, linear/logistic, neural nets); tree-based models don't."},
    {q:"Why fit a scaler on training data only?", a:"Fitting on all data lets test statistics leak into training and inflates performance."},
    {q:"What is feature engineering?", a:"Creating better input columns from raw data (ratios, date parts, combinations) — often higher impact than model choice."}
  ],
  "3-4-eda.html": [
    {q:"What is the purpose of EDA?", a:"Understand the data before modelling: catch problems, form hypotheses, choose the approach."},
    {q:"First commands on a new dataset?", a:"head(), info(), and describe()."},
    {q:"Why is a feature correlating ~1.0 with the target suspicious?", a:"It may secretly contain the answer — a sign of data leakage."},
    {q:"What does 'is the target balanced' mean?", a:"Whether classes appear in similar proportions; imbalance changes metrics and methods."}
  ],
  "3-5-splitting.html": [
    {q:"Why hold out a test set?", a:"To measure generalisation on unseen data rather than memorisation."},
    {q:"What does stratify do in train_test_split?", a:"Keeps class proportions equal across train and test — important for imbalanced data."},
    {q:"Most common form of data leakage?", a:"Scaling or imputing using the whole dataset before splitting; fit transforms on train only."},
    {q:"How does a Pipeline prevent leakage?", a:"It fits each preprocessing step on the training fold only, automatically, during fit and cross-validation."}
  ],
  "4-1-regression.html": [
    {q:"Is logistic regression for regression or classification?", a:"Classification — it outputs a probability via the sigmoid, then thresholds it."},
    {q:"What does an R² of 0.45 mean?", a:"The model explains about 45% of the variation; 1.0 is perfect, 0 is no better than predicting the mean."},
    {q:"How do you interpret a linear regression coefficient?", a:"Its sign and size show the direction and strength of that feature's effect."},
    {q:"Why prefer precision/recall over accuracy here?", a:"On medical or imbalanced problems, accuracy hides costly errors like missed positives (low recall)."}
  ],
  "4-2-knn.html": [
    {q:"How does kNN make a prediction?", a:"It takes a majority vote of the k nearest training points (averages them for regression)."},
    {q:"Why must you scale features for kNN?", a:"It is distance-based, so a large-range feature would dominate distance regardless of importance."},
    {q:"Effect of small vs large k?", a:"Small k overfits (jumpy); large k underfits (over-smoothed)."},
    {q:"Why is kNN a 'lazy' learner?", a:"It does no training — it stores the data and computes only at prediction time."}
  ],
  "4-3-trees.html": [
    {q:"Why does a single deep decision tree overfit?", a:"It keeps splitting until it memorises the training data, including its noise."},
    {q:"How does a random forest reduce overfitting?", a:"It averages many varied trees (ensembling) so their uncorrelated errors cancel out."},
    {q:"Do trees need feature scaling?", a:"No — they split on thresholds, so scale is irrelevant."},
    {q:"What does feature importance tell you (and the caveat)?", a:"How much each feature drove the splits; it shows association, not causation, and can be biased."}
  ],
  "4-4-svm.html": [
    {q:"What does an SVM maximise?", a:"The margin — the widest gap between the boundary and the nearest points of each class."},
    {q:"What are support vectors?", a:"The points closest to the boundary; they alone define it."},
    {q:"What is the kernel trick?", a:"Implicitly mapping data to a higher dimension so a straight boundary can separate non-linear classes."},
    {q:"What do C and gamma control?", a:"C is the penalty for misclassification (margin softness); gamma is each point's reach in the rbf kernel."}
  ],
  "4-5-naive-bayes.html": [
    {q:"What is the 'naive' assumption?", a:"That features are independent given the class — rarely true, but it works well in practice."},
    {q:"Why is Naive Bayes good for text?", a:"It is fast, handles many features, and works with little data — ideal for word counts."},
    {q:"Which variant for word-count features?", a:"MultinomialNB (GaussianNB for continuous numbers, BernoulliNB for binary)."},
    {q:"What theorem is it based on?", a:"Bayes' theorem."}
  ],
  "4-6-boosting.html": [
    {q:"Bagging vs boosting?", a:"Bagging (random forest) trains trees in parallel on random subsets and averages; boosting trains them sequentially, each correcting the previous one's errors."},
    {q:"Why is gradient boosting often best for tabular data?", a:"Its focused, error-correcting trees capture complex patterns and frequently top competition leaderboards."},
    {q:"Key hyperparameters of gradient boosting?", a:"n_estimators, learning_rate, and max_depth — low learning rate with many shallow trees often generalises best."},
    {q:"How does boosting overfit, and how do you control it?", a:"Too many estimators or too high a learning rate; control with fewer/shallower trees, lower lr, and early stopping."}
  ],
  "4-7-kmeans.html": [
    {q:"How does k-means work?", a:"It assigns points to the nearest of k centroids, recomputes centroids as cluster means, and repeats until stable."},
    {q:"How do you choose k?", a:"The elbow method — plot within-cluster inertia vs k and pick where it stops dropping sharply (or use silhouette score)."},
    {q:"Does k-means need scaling?", a:"Yes — it is distance-based, so unscaled features distort the clusters."},
    {q:"Is it supervised or unsupervised?", a:"Unsupervised — there are no labels; it finds structure on its own."}
  ],
  "4-8-pca.html": [
    {q:"What does PCA do?", a:"Reduces dimensionality by projecting data onto new axes (principal components) that capture the most variance."},
    {q:"When would you use PCA?", a:"To visualise high-dimensional data, speed up training, reduce noise, or fight the curse of dimensionality."},
    {q:"What is the explained variance ratio?", a:"The fraction of the data's total variance captured by each principal component."},
    {q:"Does PCA need scaling?", a:"Yes — otherwise large-scale features dominate the components."}
  ],
  "4-9-metrics.html": [
    {q:"What is a confusion matrix?", a:"A table of true vs predicted classes showing true/false positives and negatives."},
    {q:"Precision vs recall?", a:"Precision = of predicted positives, how many are correct; recall = of actual positives, how many were caught."},
    {q:"What is the F1 score?", a:"The harmonic mean of precision and recall — a single balance of the two."},
    {q:"What does ROC-AUC measure?", a:"How well the model ranks positives above negatives across all thresholds; 0.5 is random, 1.0 is perfect."}
  ],
  "4-10-tuning.html": [
    {q:"How do you tell underfitting from overfitting?", a:"Compare train vs test scores: both low = underfit; train high but test much lower = overfit."},
    {q:"What is regularization?", a:"A penalty on model complexity (L1/Lasso, L2/Ridge) that reduces overfitting; L1 can zero out features."},
    {q:"GridSearchCV vs RandomizedSearchCV?", a:"Grid tries every combination exhaustively; randomized samples a fixed number — faster for large search spaces."},
    {q:"Why tune with cross-validation, not the test set?", a:"To keep the test set untouched for a final honest estimate and avoid overfitting to it."}
  ],
  "5-1-nn-basics.html": [
    {q:"What does a single neuron compute?", a:"A weighted sum of its inputs plus a bias, passed through a non-linear activation."},
    {q:"What are the layers of a neural network?", a:"Input (features), hidden (learned intermediate patterns), and output (the prediction)."},
    {q:"Why are non-linear activations essential?", a:"Without them, stacked layers collapse into a single linear function that can't learn complex patterns."},
    {q:"Deep learning vs classical ML — when each?", a:"Deep learning for images/audio/text and big data; classical ML often wins on small/medium tabular data."}
  ],
  "5-2-activations.html": [
    {q:"ReLU vs sigmoid vs softmax — where does each go?", a:"ReLU in hidden layers, sigmoid for binary output, softmax for multi-class output."},
    {q:"What is the vanishing gradient problem?", a:"In deep nets, sigmoid/tanh gradients shrink toward zero so early layers stop learning; ReLU avoids it."},
    {q:"Which loss for classification vs regression?", a:"Cross-entropy for classification; MSE or MAE for regression."},
    {q:"Default optimizer and learning rate?", a:"Adam at about 0.001."}
  ],
  "5-3-backprop.html": [
    {q:"What are the four steps of the training loop?", a:"Forward pass, compute loss, backward pass (backprop), update weights."},
    {q:"What does backpropagation compute?", a:"How much each weight contributed to the loss — the gradient for every weight."},
    {q:"Which rule does backprop rely on?", a:"The chain rule, applied backward through the layers."},
    {q:"What is automatic differentiation?", a:"Frameworks computing the backward pass for you, so you only write the forward pass."}
  ],
  "5-4-pytorch.html": [
    {q:"What is a tensor?", a:"A NumPy-like array that can run on a GPU and track gradients for autograd."},
    {q:"List the PyTorch training-loop steps.", a:"zero_grad, forward, loss, backward, step."},
    {q:"Where do you define layers vs the forward pass?", a:"Layers in __init__, the data flow in forward, of an nn.Module subclass."},
    {q:"What happens if you forget zero_grad()?", a:"Gradients accumulate across steps and training breaks."}
  ],
  "5-5-cnn.html": [
    {q:"Why use CNNs for images?", a:"They learn local features via shared filters, using far fewer weights than fully-connected layers."},
    {q:"What does convolution do?", a:"Slides learnable filters over the image to produce feature maps highlighting patterns."},
    {q:"What does pooling do?", a:"Downsamples feature maps, keeping the strongest signals and adding small-shift robustness."},
    {q:"Name a famous CNN architecture.", a:"ResNet (also AlexNet, VGG, EfficientNet)."}
  ],
  "5-6-rnn.html": [
    {q:"What does an RNN's hidden state do?", a:"Carries a running memory of the sequence seen so far."},
    {q:"What is the vanishing gradient problem in RNNs?", a:"Gradients shrink over long sequences, so the network forgets early context."},
    {q:"How do LSTMs/GRUs help?", a:"Gates that learn what to keep, forget, and output, preserving long-range information."},
    {q:"What replaced RNNs for most language tasks?", a:"Transformers."}
  ],
  "5-7-regularization.html": [
    {q:"Name three ways to reduce overfitting in a neural net.", a:"Dropout, batch normalization, early stopping, weight decay, or data augmentation."},
    {q:"What does dropout do?", a:"Randomly disables neurons during training so the net can't over-rely on any path; it's off at test time."},
    {q:"What is transfer learning?", a:"Adapting a model pretrained on huge data to your task using a small amount of your own data."},
    {q:"What's the transfer-learning recipe?", a:"Load pretrained, freeze early layers, replace the final layer, train the new head, then optionally fine-tune."}
  ],
  "6-1-text-prep.html": [
    {q:"How do you turn text into numbers for ML?", a:"Preprocess (tokenize, clean), then vectorize with bag-of-words or TF-IDF (or embeddings)."},
    {q:"What does TF-IDF do?", a:"Weights words by frequency in a document and rarity across all documents, downplaying common words."},
    {q:"Stemming vs lemmatization?", a:"Stemming crudely chops to a root; lemmatization maps to a real dictionary base word."},
    {q:"What does bag-of-words lose?", a:"Word order, and any sense of meaning or synonyms."}
  ],
  "6-2-embeddings.html": [
    {q:"What is a word embedding?", a:"A dense vector representing a word so that similar meanings sit geometrically close."},
    {q:"How are embeddings learned?", a:"From context — words used in similar surroundings get similar vectors (word2vec, GloVe)."},
    {q:"What does cosine similarity measure?", a:"The angle between two vectors; 1 = same direction, 0 = unrelated."},
    {q:"word2vec vs contextual (BERT) embeddings?", a:"word2vec gives one fixed vector per word; contextual embeddings vary with the sentence."}
  ],
  "6-3-transformers.html": [
    {q:"What is attention?", a:"A mechanism letting each token weigh how much every other token matters to its representation."},
    {q:"What are Query, Key, and Value?", a:"Query = what I seek, Key = what I offer, Value = info I carry; score Q against K, softmax, blend the V's."},
    {q:"What did transformers improve over RNNs?", a:"Parallel processing of whole sequences and much better long-range context."},
    {q:"Why do transformers need positional encoding?", a:"They process tokens all at once, so word position must be injected explicitly."}
  ],
  "6-4-pretrained.html": [
    {q:"Why use pretrained models?", a:"They've already learned language from huge data; you adapt them cheaply instead of training from scratch."},
    {q:"What does the Hugging Face pipeline give you?", a:"Ready-to-use pretrained models for tasks like sentiment, summarization, and QA in a few lines."},
    {q:"When use TF-IDF + classifier over a transformer?", a:"For simple classification on your own labelled data when you want speed and offline use."},
    {q:"How can an LLM do NLP with no training data?", a:"You describe the task in the prompt and the pretrained model performs it zero-shot."}
  ]
};

function buildInterview(){
  var layout = document.querySelector(".layout"); if(!layout) return;
  if(document.querySelector(".rightbar")) return;       // don't add twice
  var qs = INTERVIEW[curFile()] || INTERVIEW._default;
  var aside = document.createElement("aside");
  aside.className = "rightbar";
  var html = '<h4>Interview questions</h4>';
  qs.forEach(function(item){
    html += '<details class="iq"><summary>' + item.q + '</summary><div class="ia">' + item.a + '</div></details>';
  });
  html += '<p class="iq-tip">Try to answer out loud before expanding. These are the questions this topic actually gets asked in interviews.</p>';
  aside.innerHTML = html;
  layout.appendChild(aside);
}

document.addEventListener("DOMContentLoaded", function(){
  initTheme();
  var tb=document.getElementById("themebtn"); if(tb) tb.onclick=function(){ applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark"); };
  buildSidebar(); buildHomeTOC(); buildPager(); updateProgress(); initDoneCheck(); bindSearch(); bindCopy(); bindHamb(); buildInterview();
  if(window.hljs) hljs.highlightAll();
});
