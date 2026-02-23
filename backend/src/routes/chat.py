from flask import Blueprint, request, jsonify
from services.ollama import sendMessage

chat_endpoint = Blueprint("chat", __name__)

@chat_endpoint.route("/", methods=["POST"])
def chat():
    data = request.json

    user_message = data.get('message', '')
    
    if not user_message:
        return jsonify({'error': 'No message provided'}), 400

    # Call Ollama model service
    response_text = sendMessage(user_message)
    
    return jsonify({'response': response_text})