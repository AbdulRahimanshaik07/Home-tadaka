from flask import Blueprint, render_template, flash, jsonify
import json
import os
from ..database import get_collection


general_bp = Blueprint("general", __name__)


@general_bp.route("/")
def index():
    return render_template("index.html")


@general_bp.route("/customer")
def customer():
    return render_template("customer.html")


@general_bp.route("/chef")
def chef():
    return render_template("chef.html")


@general_bp.route("/mart")
def mart():
    return render_template("mart.html")


@general_bp.route("/about")
def about():
    return render_template("about.html")


@general_bp.route("/contact")
def contact():
    return render_template("contact.html")

@general_bp.route("/subscription")
def subscription():
    return render_template("subscription.html")

@general_bp.route("/healthy_bites")
def healthy_bites():
    return render_template("healthy_bites.html")


@general_bp.route("/seed")
def seed():
    # Simple demo seed loader for meals and ingredients
    data_path = os.path.join(os.path.dirname(__file__), "..", "..", "data", "seed.json")
    with open(data_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    meals = data.get("meals", [])
    ingredients = data.get("ingredients", [])
    if meals:
        get_collection("meals").insert_many(meals)
    if ingredients:
        get_collection("ingredients").insert_many(ingredients)
    return jsonify({"ok": True, "meals": len(meals), "ingredients": len(ingredients)})


@general_bp.route("/chat", methods=["POST"])
def chat():
    from flask import request
    data = request.get_json(force=True)
    message = (data or {}).get("message", "").lower()

    # Simple rule-based responses simulating AI
    responses = []
    if not message:
        return jsonify({"reply": "Hi! Tell me about your diet goals or allergies."})

    if "allergy" in message or "allergic" in message:
        if "chicken" in message:
            responses.append("You mentioned a chicken allergy. Avoid chicken-based dishes. Try our Dal Khichdi or Paneer Butter Masala for safe protein options.")
        if "egg" in message:
            responses.append("Noted egg sensitivity. Prefer Vegan or Veg options like Dal Khichdi or Special Thali.")
        if not responses:
            responses.append("Thanks for sharing your allergy. I’ll recommend dishes that avoid those ingredients.")

    if "protein" in message:
        responses.append("For high-protein diets, Chef Ramesh and Chef Aisha specialize in balanced, protein-rich meals like Chicken Curry and Paneer options.")

    if "weight" in message or "loss" in message:
        responses.append("For weight management, consider the Balanced Diet plan and lighter options like Dal Khichdi. I can start a subscription survey if you like.")

    if "subscription" in message or "plan" in message:
        responses.append("We offer a Balanced Diet subscription with a 4-step survey to personalize your plan. Navigate to Subscription to get started.")

    if "recommend" in message or "suggest" in message:
        responses.append("Based on popular choices: Paneer Butter Masala (Veg), Dal Khichdi (Vegan), and Egg Biryani (Eggetarian). Would you like to add any to your cart?")

    if not responses:
        responses.append("I can help with allergies, protein goals, or plans. Ask me about meals, ingredients, or subscriptions.")

    return jsonify({"reply": " ".join(responses)})


