from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename

from pathlib import Path
import tempfile
import os

from model import predict_image
from video_predictor import predict_video

app = Flask(__name__)
CORS(app)

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
VIDEO_EXTENSIONS = {".mp4", ".avi", ".mov", ".mkv"}



@app.route("/predict", methods=["POST"])
def predict():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    print("Request method:", request.method)
    print("Content type:", request.content_type)
    print("Received files:", request.files)
    print("Received form data:", request.form)

    uploaded_file = request.files["file"]

    if uploaded_file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    filename = secure_filename(uploaded_file.filename)
    extension = Path(filename).suffix.lower()

    if extension not in IMAGE_EXTENSIONS | VIDEO_EXTENSIONS:
        return jsonify({"error": "Unsupported file type"}), 400

    temp_path = None

    try:
        with tempfile.NamedTemporaryFile(
            suffix=extension,
            delete=False
        ) as temp_file:

            temp_path = temp_file.name
            uploaded_file.save(temp_path)

        if extension in IMAGE_EXTENSIONS:
            prediction, confidence = predict_image(temp_path)

            result = {
                "prediction": prediction,
                "confidence": round(float(confidence) * 100, 2),
                "media_type": "image"
            }

        else:
            result = predict_video(temp_path)
            result["media_type"] = "video"

        return jsonify(result), 200

    except Exception as error:
        return jsonify({"error": str(error)}), 500

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
