from api.routes import app
import os

if __name__ == "__main__":
    # Start the Flask API server on port 5001 (5000 is often used by macOS ControlCenter)
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port, debug=True)