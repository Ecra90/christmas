from flask import Flask, jsonify
from flask_cors import CORS

from routes.christmas import christmas_bp
from routes.flowers import flowers_bp
from routes.bouquets import bouquets_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(christmas_bp)
app.register_blueprint(flowers_bp)
app.register_blueprint(bouquets_bp)

@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to Christmas Wonderland!",
        "status": "running"
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)