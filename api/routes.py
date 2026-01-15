from flask import Flask, request, jsonify, send_from_directory
from models.text_recommender import TextRecommender
from models.clustering import cluster_embeddings
import numpy as np
import torch
from flask_cors import CORS
from transformers import DistilBertTokenizerFast

app = Flask(__name__, static_folder='static', static_url_path='/static')
# Enable CORS for local frontend development
CORS(app)

# Device for model inference
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Lazy-loaded model and tokenizer. We avoid downloading/model init at import
# time so the server can start and serve static files quickly. The model will
# be initialized on the first inference request.
model = None
tokenizer = None


def ensure_model_loaded():
    global model, tokenizer
    if model is None or tokenizer is None:
        # Initialize tokenizer and model (may download weights on first run)
        tokenizer = DistilBertTokenizerFast.from_pretrained("distilbert-base-uncased")
        model = TextRecommender(num_recommendations=5)
        # Load the pretrained BERT weights first
        model.bert.from_pretrained("distilbert-base-uncased")
        model.to(DEVICE)
        model.eval()

@app.route("/recommend", methods=["POST"])
def recommend():
    """
    Expects JSON {"input_ids": [...], "attention_mask": [...]}.
    Returns text recommendation scores and clusters.
    """
    data = request.get_json()
    try:
        input_ids = torch.tensor(data.get("input_ids")).long()
        attention_mask = torch.tensor(data.get("attention_mask")).long()
    except Exception:
        return jsonify({"error": "Invalid input format. Expect lists for input_ids and attention_mask."}), 400

    # Ensure model is loaded (may trigger download on first request)
    ensure_model_loaded()

    input_ids = input_ids.to(DEVICE)
    attention_mask = attention_mask.to(DEVICE)

    # Get recommendations and cluster weights from model
    recommendations, cluster_weights = model(input_ids, attention_mask)

    # For demonstration, perform clustering on the recommendation vectors if we have enough samples
    recommendations_np = recommendations.detach().cpu().numpy()
    if recommendations_np.shape[0] >= 2:
        clusters = cluster_embeddings(recommendations_np, num_clusters=2)
    else:
        # If only one sample, assign it to cluster 0
        clusters = np.zeros(recommendations_np.shape[0], dtype=int)

    return jsonify({
        "recommendations": recommendations.detach().cpu().tolist(),
        "clusters": clusters.tolist(),
        "cluster_weights": cluster_weights.detach().cpu().tolist()
    })

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_spa(path):
    """Serve built frontend files from the api/static folder.

    If a file exists under the static directory, serve it. Otherwise return
    index.html so the client-side router can handle the route.
    """
    static_dir = app.static_folder
    # If requested file exists, serve it
    try:
        from pathlib import Path
        if path and Path(static_dir, path).exists():
            return send_from_directory(static_dir, path)
    except Exception:
        pass
    # Fallback to index.html for SPA routes
    return send_from_directory(static_dir, 'index.html')

@app.route("/recommend-text", methods=["POST"])
def recommend_text():
    """
    Accepts JSON {"text": "..."} or {"texts": ["...", ...]}.
    Tokenizes server-side with the same DistilBERT tokenizer and returns recommendations.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No JSON body provided."}), 400

        texts = None
        if isinstance(data.get("text"), str):
            texts = [data.get("text")]
        elif isinstance(data.get("texts"), list):
            texts = data.get("texts")
        else:
            return jsonify({"error": "Provide 'text' (string) or 'texts' (list of strings)."}), 400

        # Ensure model/tokenizer are loaded (may download on first request)
        ensure_model_loaded()

        # Tokenize using transformers tokenizer
        enc = tokenizer(texts, padding=True, truncation=True, max_length=32, return_tensors="pt")
        input_ids = enc["input_ids"].to(DEVICE)
        attention_mask = enc["attention_mask"].to(DEVICE)

        with torch.no_grad():
            recommendations, cluster_weights = model(input_ids, attention_mask)

            # Extract numpy arrays
            recommendations_np = recommendations.detach().cpu().numpy()
            cluster_weights_np = cluster_weights.detach().cpu().numpy()

            # For single samples, just assign cluster 0
            if recommendations_np.shape[0] == 1:
                clusters = [0]  # Single cluster for one sample
            else:
                # Only try clustering if we have multiple samples
                clusters = cluster_embeddings(recommendations_np, num_clusters=2).tolist()

            return jsonify({
                "recommendations": recommendations_np.tolist(),
                "clusters": clusters,
                "cluster_weights": cluster_weights_np.tolist()
            })
    except Exception as e:
        app.logger.error(f"Error in recommend_text: {str(e)}")
        return jsonify({"error": str(e)}), 500
