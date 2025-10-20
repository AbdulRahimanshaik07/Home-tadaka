from flask import Blueprint, request, jsonify
from ..models.meal_model import list_meals
from ..database import get_collection
import random


customer_bp = Blueprint("customer_api", __name__)


@customer_bp.route("/meals", methods=["GET"])
def get_meals():
    meals = list_meals()
    for m in meals:
        m["_id"] = str(m["_id"])  # jsonify ObjectId
    return jsonify(meals)


@customer_bp.route("/order", methods=["POST"])
def create_order():
    data = request.get_json(force=True)
    order = {
        "customer_name": data.get("customer_name"),
        "email": data.get("email"),
        "meal_id": data.get("meal_id"),
        "quantity": data.get("quantity", 1),
        "notes": data.get("notes"),
        "status": "received",
    }
    result = get_collection("orders").insert_one(order)
    return jsonify({"ok": True, "order_id": str(result.inserted_id)})


@customer_bp.route("/ai/suggest-meals", methods=["POST"])  # mock AI suggestions
def ai_suggest_meals():
    data = request.get_json(force=True)
    goal = (data or {}).get("goal", "balanced")
    catalog = [
        {"title": "Veggie Bowl", "calories": 420, "protein": 18},
        {"title": "Lean Chicken & Quinoa", "calories": 520, "protein": 38},
        {"title": "Tofu Stir Fry", "calories": 460, "protein": 24},
        {"title": "Dal & Brown Rice", "calories": 500, "protein": 22},
    ]
    random.shuffle(catalog)
    suggestions = catalog[:3]
    return jsonify({"goal": goal, "suggestions": suggestions})


@customer_bp.route("/subscription", methods=["POST"])  # save survey
def save_subscription():
    data = request.get_json(force=True)
    if not isinstance(data, dict):
        return jsonify({"ok": False, "error": "invalid payload"}), 400
    result = get_collection("subscriptions").insert_one({**data, "created_at": data.get("created_at")})
    return jsonify({"ok": True, "subscription_id": str(result.inserted_id)})


