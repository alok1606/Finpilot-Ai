import numpy as np
from sklearn.ensemble import IsolationForest


def detect_anomalies(transactions: list) -> list:
    if len(transactions) < 5:
        return [
            {
                "transaction_id": t.id,
                "description": t.description,
                "amount": t.amount,
                "date": str(t.date),
                "anomaly_score": 0.0,
                "is_anomaly": False,
                "status": "Normal",
            }
            for t in transactions
        ]

    amounts = np.array([[t.amount] for t in transactions])
    model = IsolationForest(contamination=0.1, random_state=42, n_estimators=100)
    model.fit(amounts)

    # decision_function: lower score = more anomalous (negative = anomaly)
    raw_scores = model.decision_function(amounts)
    predictions = model.predict(amounts)

    score_range = raw_scores.max() - raw_scores.min() + 1e-9
    results = []
    for i, t in enumerate(transactions):
        # Invert: 1.0 = most suspicious, 0.0 = most normal
        normalized = float((raw_scores.max() - raw_scores[i]) / score_range)
        is_anomaly = predictions[i] == -1
        results.append(
            {
                "transaction_id": t.id,
                "description": t.description,
                "amount": t.amount,
                "date": str(t.date)[:10],
                "anomaly_score": round(normalized, 4),
                "is_anomaly": is_anomaly,
                "status": "Suspicious" if is_anomaly else "Normal",
            }
        )
    return results
