from collections import defaultdict

def generate_recommendations(transactions: list) -> list:
    if not transactions:
        return [{"title": "Start Tracking", "description": "Upload your transactions to get personalized recommendations.", "priority": "info"}]

    total = sum(t.amount for t in transactions)
    if total == 0:
        return []

    category_totals = defaultdict(float)
    for t in transactions:
        category_totals[t.category] += t.amount

    recommendations = []
    category_pct = {k: (v / total) * 100 for k, v in category_totals.items()}

    if category_pct.get("Food", 0) > 30:
        rec_amount = category_totals["Food"] * 0.10
        recommendations.append({
            "title": "Reduce Food Spending",
            "description": f"Food expenses are {category_pct['Food']:.1f}% of total spend. Reducing by 10% saves ₹{rec_amount:.0f}/month. Consider meal prepping.",
            "priority": "high",
            "potential_savings": round(rec_amount, 2),
            "category": "Food"
        })

    if category_pct.get("Entertainment", 0) > 15:
        rec_amount = category_totals["Entertainment"] * 0.20
        recommendations.append({
            "title": "Cut Entertainment Costs",
            "description": f"Entertainment is {category_pct['Entertainment']:.1f}% of budget. Review streaming subscriptions and cancel unused ones. Savings: ₹{rec_amount:.0f}.",
            "priority": "high",
            "potential_savings": round(rec_amount, 2),
            "category": "Entertainment"
        })

    if category_pct.get("Shopping", 0) > 25:
        rec_amount = category_totals["Shopping"] * 0.15
        recommendations.append({
            "title": "Mindful Shopping",
            "description": f"Shopping accounts for {category_pct['Shopping']:.1f}% of expenses. Implement a 48-hour rule before non-essential purchases. Potential savings: ₹{rec_amount:.0f}.",
            "priority": "medium",
            "potential_savings": round(rec_amount, 2),
            "category": "Shopping"
        })

    if category_pct.get("Transportation", 0) > 20:
        rec_amount = category_totals["Transportation"] * 0.15
        recommendations.append({
            "title": "Optimize Transportation",
            "description": f"Transportation at {category_pct['Transportation']:.1f}% is high. Consider carpooling, monthly passes, or WFH days. Save ₹{rec_amount:.0f}.",
            "priority": "medium",
            "potential_savings": round(rec_amount, 2),
            "category": "Transportation"
        })

    if not any(c in category_totals for c in ["Healthcare"]) or category_pct.get("Healthcare", 0) < 2:
        recommendations.append({
            "title": "Invest in Health",
            "description": "Low healthcare spending detected. Consider allocating 5% of income to health insurance and preventive care.",
            "priority": "info",
            "potential_savings": 0,
            "category": "Healthcare"
        })

    top_category = max(category_pct.items(), key=lambda x: x[1]) if category_pct else None
    if top_category and top_category[1] > 40:
        recommendations.append({
            "title": f"Diversify Spending",
            "description": f"{top_category[0]} dominates {top_category[1]:.1f}% of your budget. Aim for a balanced distribution across categories.",
            "priority": "medium",
            "potential_savings": 0,
            "category": top_category[0]
        })

    monthly_avg = total / max(1, len(set(str(t.date)[:7] for t in transactions)))
    recommended_savings = monthly_avg * 0.20
    recommendations.append({
        "title": "20% Savings Rule",
        "description": f"Aim to save ₹{recommended_savings:.0f}/month (20% of avg spend). Consider SIPs or recurring deposits.",
        "priority": "info",
        "potential_savings": round(recommended_savings, 2),
        "category": "General"
    })

    return recommendations

def calculate_health_score(transactions: list) -> dict:
    if not transactions:
        return {"score": 50, "grade": "C", "message": "Upload transactions to get your financial health score."}

    total = sum(t.amount for t in transactions)
    category_totals = defaultdict(float)
    for t in transactions:
        category_totals[t.category] += t.amount

    score = 100
    category_pct = {k: (v / total) * 100 for k, v in category_totals.items()}

    if category_pct.get("Food", 0) > 35:
        score -= 15
    elif category_pct.get("Food", 0) > 25:
        score -= 7

    if category_pct.get("Entertainment", 0) > 20:
        score -= 10
    elif category_pct.get("Entertainment", 0) > 12:
        score -= 5

    if category_pct.get("Shopping", 0) > 30:
        score -= 12
    elif category_pct.get("Shopping", 0) > 20:
        score -= 6

    if category_pct.get("Bills", 0) > 50:
        score -= 15

    if category_pct.get("Healthcare", 0) > 1:
        score += 5

    if category_pct.get("Education", 0) > 2:
        score += 5

    score = max(10, min(100, score))

    if score >= 80:
        grade, message = "A", "Excellent financial health! Keep it up."
    elif score >= 65:
        grade, message = "B", "Good financial habits with room for improvement."
    elif score >= 50:
        grade, message = "C", "Average spending patterns. Focus on reducing discretionary spend."
    elif score >= 35:
        grade, message = "D", "Concerning spending habits. Immediate action recommended."
    else:
        grade, message = "F", "Critical financial health. Seek immediate financial guidance."

    return {"score": score, "grade": grade, "message": message}
