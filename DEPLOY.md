Deployment steps (simple)

This project contains a Flask backend and a Vite React frontend. The frontend is built
into the backend's `api/static` folder so the Flask app can serve the single-page app
in production.

Quick start (Linux / macOS):

1. Build the frontend

```bash
cd project/frontend
npm install
npm run build
```

This will emit files into `project/api/static` (the Flask app serves them).

2. Create a Python virtual environment and install server dependencies

```bash
cd project
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

3. Run the production server (example using gunicorn)

```bash
# install gunicorn if not present
pip install gunicorn

# Run 4 worker processes binding to port 5000
PYTHONPATH=$(pwd) gunicorn -w 4 -b 0.0.0.0:5000 api.server:app
```

Notes:
- The first request that triggers model loading may download model weights (transformers)
  and take time. To avoid a cold start, you can warm the model by calling `/recommend-text`
  once after deployment.
- For development, run the backend and the frontend separately. The frontend dev server
  proxies API requests to `http://localhost:5000` (configured in `vite.config.js`).
