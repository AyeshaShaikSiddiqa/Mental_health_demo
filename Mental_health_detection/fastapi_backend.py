from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import re
import nltk
from nltk.corpus import stopwords

# Download stopwords
nltk.download("stopwords")
stop_words = set(stopwords.words("english"))

# Load model & vectorizer
model = joblib.load("mental_health_model.pkl")
vectorizer = joblib.load("tfidf_vectorizer.pkl")

LABELS = [
    "Depression",
    "Anxiety",
    "Stress",
    "Loneliness",
    "Insomnia",
    "Low_Self_Esteem",
    "Emotional_Instability",
    "Social_Withdrawal",
    "Hopelessness",
    "Mood_Swings",
    "Motivation_Loss",
    "Negative_Thoughts",
    "Suicidal_Ideation"
]

def clean_text(text):
    text = text.lower()
    text = re.sub(r"[^a-z\s]", "", text)
    text = " ".join(word for word in text.split() if word not in stop_words)
    return text

app = FastAPI()
class PostInput(BaseModel):
    text: str


@app.post("/predict")
def predict(input: PostInput):
    text = clean_text(input.text)
    vec = vectorizer.transform([text])
    probs = model.predict_proba(vec)[0]

    results = {
        label: f"{round(float(prob)*100, 2)} %"
        for label, prob in zip(LABELS, probs)
    }

    return {"predictions": results}
app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")
