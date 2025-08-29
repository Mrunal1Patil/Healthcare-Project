import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
import joblib

# Step 1: Load dataset
df = pd.read_csv("symptom_data.csv")
df = df.dropna()  # ✅ remove any missing values

# Step 2: Split into features and labels
X = df["symptoms"]
y = df["doctor"]

# Step 3: Create a pipeline (text → vector → classifier)
model = make_pipeline(TfidfVectorizer(), MultinomialNB())

# Step 4: Train the model
model.fit(X, y)

# Step 5: Save the model to a file
joblib.dump(model, "symptom_model.pkl")

print("✅ Model trained and saved as symptom_model.pkl")