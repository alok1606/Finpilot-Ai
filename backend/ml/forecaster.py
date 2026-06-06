import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from datetime import datetime, timedelta
from dateutil.relativedelta import relativedelta

def prepare_monthly_data(transactions: list) -> pd.DataFrame:
    if not transactions:
        return pd.DataFrame()
    df = pd.DataFrame([{
        "date": t.date,
        "amount": t.amount
    } for t in transactions])
    df["date"] = pd.to_datetime(df["date"])
    df["year_month"] = df["date"].dt.to_period("M")
    monthly = df.groupby("year_month")["amount"].sum().reset_index()
    monthly["month_idx"] = range(len(monthly))
    monthly["year_month_str"] = monthly["year_month"].astype(str)
    return monthly

def train_and_forecast(transactions: list, months_ahead: int = 3):
    monthly = prepare_monthly_data(transactions)
    if len(monthly) < 2:
        avg = monthly["amount"].mean() if len(monthly) > 0 else 5000.0
        results = []
        for i in range(months_ahead):
            future_date = datetime.utcnow() + relativedelta(months=i+1)
            results.append({
                "month": future_date.strftime("%Y-%m"),
                "predicted_amount": round(avg, 2),
                "model": "average"
            })
        return results, {"mae": 0, "rmse": 0, "r2": 0, "best_model": "average"}

    X = monthly[["month_idx"]].values
    y = monthly["amount"].values

    lr = LinearRegression()
    lr.fit(X, y)
    lr_pred = lr.predict(X)
    lr_mae = mean_absolute_error(y, lr_pred)
    lr_rmse = np.sqrt(mean_squared_error(y, lr_pred))
    lr_r2 = r2_score(y, lr_pred)

    rf = RandomForestRegressor(n_estimators=100, random_state=42)
    rf.fit(X, y)
    rf_pred = rf.predict(X)
    rf_mae = mean_absolute_error(y, rf_pred)
    rf_rmse = np.sqrt(mean_squared_error(y, rf_pred))
    rf_r2 = r2_score(y, rf_pred)

    if rf_mae <= lr_mae:
        best_model = rf
        best_name = "Random Forest"
        metrics = {"mae": round(rf_mae, 2), "rmse": round(rf_rmse, 2), "r2": round(rf_r2, 4), "best_model": best_name}
    else:
        best_model = lr
        best_name = "Linear Regression"
        metrics = {"mae": round(lr_mae, 2), "rmse": round(lr_rmse, 2), "r2": round(lr_r2, 4), "best_model": best_name}

    last_idx = monthly["month_idx"].max()
    forecasts = []
    for i in range(1, months_ahead + 1):
        next_idx = last_idx + i
        pred = best_model.predict([[next_idx]])[0]
        future_period = monthly["year_month"].max() + i
        forecasts.append({
            "month": str(future_period),
            "predicted_amount": round(max(pred, 0), 2),
            "model": best_name
        })

    return forecasts, metrics
