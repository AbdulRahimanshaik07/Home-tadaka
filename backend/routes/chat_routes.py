from flask import Blueprint, request, jsonify
from ..models.chatbot_model import get_chatbot_response

chat_bp = Blueprint("chat", __name__)

@chat_bp.route("/chat", methods=["POST"])
def chat():
    """
    Handle chat messages and return static responses
    """
    data = request.get_json()
    
    if not data or "message" not in data:
        return jsonify({
            "status": "error",
            "message": "No message provided"
        }), 400
        
    # Get response from chatbot model
    response = get_chatbot_response(data["message"])
    
    # Ensure the response has the expected format for frontend
    if response["status"] == "success":
        return jsonify({
            "status": "success",
            "message": response["response"],
            "suggestions": response.get("suggestions", [])
        })
    else:
        return jsonify({
            "status": "error",
            "message": response["response"]
        })