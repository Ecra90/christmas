from flask import Blueprint, jsonify

flowers_bp = Blueprint("flowers", __name__)

FLOWERS = [
    {
        "id": 1,
        "name": "White Lily",
        "type": "lily",
        "price": 150,
        "description": "Elegant white lilies with delicate petals."
    },
    {
        "id": 2,
        "name": "Red Rose",
        "type": "rose",
        "price": 100,
        "description": "Beautiful red roses symbolising love."
    },
    {
        "id": 3,
        "name": "Pink Rose",
        "type": "rose",
        "price": 120,
        "description": "Soft pink roses for a romantic bouquet."
    }
]

@flowers_bp.route("/api/flowers", methods=["GET"])
def get_flowers():
    return jsonify(FLOWERS)