import os
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "categorizer.joblib")
os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)

TRAINING_DATA = [
    ("Swiggy", "Food"), ("Zomato", "Food"), ("McDonald's", "Food"), ("Pizza Hut", "Food"),
    ("Dominos", "Food"), ("KFC", "Food"), ("Burger King", "Food"), ("Starbucks", "Food"),
    ("Cafe Coffee Day", "Food"), ("Uber Eats", "Food"), ("Blinkit groceries", "Food"),
    ("BigBasket", "Food"), ("Dunzo grocery", "Food"), ("Restaurant bill", "Food"),
    ("Uber", "Transportation"), ("Ola", "Transportation"), ("Rapido", "Transportation"),
    ("Metro card recharge", "Transportation"), ("IRCTC train ticket", "Transportation"),
    ("IndiGo flight", "Transportation"), ("SpiceJet", "Transportation"), ("Petrol pump", "Transportation"),
    ("Parking fee", "Transportation"), ("Auto rickshaw", "Transportation"), ("Bus ticket", "Transportation"),
    ("Amazon", "Shopping"), ("Flipkart", "Shopping"), ("Myntra", "Shopping"), ("Ajio", "Shopping"),
    ("Nykaa", "Shopping"), ("Meesho", "Shopping"), ("Snapdeal", "Shopping"), ("Reliance Digital", "Shopping"),
    ("Croma", "Shopping"), ("Lifestyle", "Shopping"), ("H&M", "Shopping"), ("Zara", "Shopping"),
    ("Netflix", "Entertainment"), ("Spotify", "Entertainment"), ("Amazon Prime", "Entertainment"),
    ("Hotstar", "Entertainment"), ("Sony LIV", "Entertainment"), ("YouTube Premium", "Entertainment"),
    ("BookMyShow movie", "Entertainment"), ("Gaming purchase", "Entertainment"), ("Steam", "Entertainment"),
    ("Electricity bill", "Bills"), ("Water bill", "Bills"), ("Gas bill", "Bills"),
    ("Internet broadband", "Bills"), ("Mobile recharge", "Bills"), ("DTH recharge", "Bills"),
    ("Insurance premium", "Bills"), ("Credit card payment", "Bills"), ("Loan EMI", "Bills"),
    ("Rent payment", "Bills"), ("Society maintenance", "Bills"),
    ("Apollo Pharmacy", "Healthcare"), ("Medplus pharmacy", "Healthcare"), ("Doctor consultation", "Healthcare"),
    ("Hospital bill", "Healthcare"), ("Diagnostic lab", "Healthcare"), ("Dentist", "Healthcare"),
    ("Gym membership", "Healthcare"), ("Yoga class", "Healthcare"), ("Medicine purchase", "Healthcare"),
    ("Udemy course", "Education"), ("Coursera subscription", "Education"), ("Book purchase", "Education"),
    ("School fees", "Education"), ("College tuition", "Education"), ("Coaching institute", "Education"),
    ("BYJU's", "Education"), ("Unacademy", "Education"), ("Skill course online", "Education"),
    ("ATM withdrawal", "Miscellaneous"), ("Bank transfer", "Miscellaneous"), ("UPI payment", "Miscellaneous"),
    ("Wallet top up", "Miscellaneous"), ("Gift purchase", "Miscellaneous"), ("Donation", "Miscellaneous"),
    ("Salary credit", "Miscellaneous"), ("Interest earned", "Miscellaneous"),
]

def train_model():
    texts, labels = zip(*TRAINING_DATA)
    pipeline = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), max_features=5000)),
        ("clf", RandomForestClassifier(n_estimators=200, random_state=42, n_jobs=-1)),
    ])
    pipeline.fit(list(texts), list(labels))
    joblib.dump(pipeline, MODEL_PATH)
    return pipeline

def load_model():
    if os.path.exists(MODEL_PATH):
        return joblib.load(MODEL_PATH)
    return train_model()

def predict_category(description: str) -> str:
    model = load_model()
    return model.predict([description])[0]

def predict_categories_batch(descriptions: list) -> list:
    model = load_model()
    return model.predict(descriptions).tolist()
