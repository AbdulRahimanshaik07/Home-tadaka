from flask import Blueprint, request, jsonify
from ..models.chef_model import create_chef, list_chefs
import random


chef_bp = Blueprint("chef_api", __name__)


@chef_bp.route("/chef/register", methods=["POST"])
def register_chef():
    data = request.form.to_dict() if request.form else (request.get_json() or {})
    # In a real app, handle file uploads (kitchen_photo) via request.files
    chef_id = create_chef({
        "name": data.get("name"),
        "kitchen_photo": data.get("kitchen_photo"),
        "menu_list": data.get("menu_list", []),
        "hygiene_score": int(data.get("hygiene_score", 60)),
    })
    return jsonify({"ok": True, "chef_id": chef_id})


@chef_bp.route("/chef/list", methods=["GET"])
def chef_list():
    chefs = list_chefs()
    for c in chefs:
        c["_id"] = str(c["_id"])  # jsonify ObjectId
    return jsonify(chefs)


@chef_bp.route("/chef/ai-feedback", methods=["POST"])  # mock AI feedback
def chef_ai_feedback():
    data = request.get_json(force=True)
    menu = data.get("menu", [])
    tips = [
        "Add leafy greens for micronutrients.",
        "Balance carbs with protein to improve satiety.",
        "Consider seasonal produce to reduce cost and improve freshness.",
        "Reduce added sugars and sodium for better heart health.",
    ]
    random.shuffle(tips)
    return jsonify({"menu": menu, "feedback": tips[:2]})


