from flask import Blueprint, jsonify
from datetime import datetime

christmas_bp = Blueprint("christmas", __name__)

@christmas_bp.route("/api/christmas", methods=["GET"])
def christmas_countdown():
    now = datetime.now()
    christmas = datetime(now.year, 12, 25)

    if now >= christmas:
        christmas = datetime(now.year + 1, 12, 25)

    remaining = christmas - now

    return jsonify({
        "title": "Welcome to Christmas Wonderland!",
        "days": remaining.days,
        "hours": remaining.seconds // 3600,
        "minutes": (remaining.seconds % 3600) // 60,
        "seconds": remaining.seconds % 60
    })