"""
Fake News Detection API - Flask Backend
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
from ollama_client import check_ollama_health, get_available_models, analyze_news

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

@app.route("/api/health", methods=["GET"])
def health_check():
    """Check server and Ollama connectivity."""
    ollama_status = check_ollama_health()
    models = get_available_models() if ollama_status else []
    
    return jsonify({
        "server": "online",
        "ollama": "connected" if ollama_status else "disconnected",
        "available_models": models
    })

@app.route("/api/analyze", methods=["POST"])
def analyze():
    """Analyze news text for fake news indicators."""
    data = request.get_json()
    
    if not data or "text" not in data:
        return jsonify({
            "success": False,
            "error": "Missing 'text' field in request body"
        }), 400
    
    text = data["text"].strip()
    
    if len(text) < 50:
        return jsonify({
            "success": False,
            "error": "Text too short. Please provide at least 50 characters for analysis."
        }), 400
    
    if len(text) > 10000:
        return jsonify({
            "success": False,
            "error": "Text too long. Maximum 10,000 characters allowed."
        }), 400
    
    # Get model from request or use default
    model = data.get("model", "llama2")
    
    # Perform analysis
    result = analyze_news(text, model)
    
    if result.get("success"):
        return jsonify(result)
    else:
        return jsonify(result), 500

@app.route("/api/models", methods=["GET"])
def list_models():
    """List available Ollama models."""
    models = get_available_models()
    return jsonify({"models": models})

if __name__ == "__main__":
    print("🔍 Fake News Detection API")
    print("=" * 40)
    
    # Check Ollama on startup
    if check_ollama_health():
        models = get_available_models()
        print(f"✅ Ollama connected - Models: {', '.join(models) if models else 'None found'}")
    else:
        print("⚠️  Ollama not running! Start it with: ollama serve")
    
    print("=" * 40)
    print("🚀 Starting server at http://localhost:5000")
    app.run(host="0.0.0.0", port=5000, debug=True)
