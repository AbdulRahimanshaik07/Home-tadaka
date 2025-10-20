from flask import Blueprint, request, jsonify
from ..models.ingredient_model import list_ingredients
from ..database import get_collection


mart_bp = Blueprint("mart_api", __name__)


@mart_bp.route("/ingredients", methods=["GET"])
def get_ingredients():
    items = list_ingredients()
    for it in items:
        it["_id"] = str(it["_id"])  # jsonify ObjectId
    return jsonify(items)


@mart_bp.route("/cart", methods=["POST"])  # simplistic cart persistence
def update_cart():
    data = request.get_json(force=True)
    user = data.get("user", "guest")
    cart = data.get("cart", [])
    get_collection("carts").update_one(
        {"user": user}, {"$set": {"user": user, "cart": cart}}, upsert=True
    )
    return jsonify({"ok": True})


@mart_bp.route("/checkout", methods=["POST"])  # mock checkout
def checkout():
    data = request.get_json(force=True)
    order = {
        "user": data.get("user", "guest"),
        "address": data.get("address"),
        "cart": data.get("cart", []),
        "status": "processing",
    }
    result = get_collection("mart_orders").insert_one(order)
    return jsonify({"ok": True, "order_id": str(result.inserted_id)})


