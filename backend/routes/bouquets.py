from flask import Blueprint, request, jsonify

bouquets_bp = Blueprint("bouquets", __name__)

bouquets = []

@bouquets_bp.route("/api/bouquets", methods=["GET"])
def get_bouquets():
    return jsonify(bouquets)

@bouquets_bp.route("/api/bouquets", methods=["POST"])
def create_bouquet():
    data = request.get_json()

    if not data or not data.get("flowers"):
        return jsonify({"error": "Please select flowers for your bouquet."}), 400

    bouquet = {
        "id": len(bouquets) + 1,
        "customer": data.get("customer", "Guest"),
        "flowers": data["flowers"],
        "message": data.get("message", ""),
        "status": "Created"
    }

    bouquets.append(bouquet)

    return jsonify({
        "message": "Your bouquet has been created!",
        "bouquet": bouquet
    }), 201