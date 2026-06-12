from flask import Flask, jsonify
from deepface import DeepFace
import cv2
import os

app = Flask(__name__)

@app.route("/face-login")

def face_login():

    cap = cv2.VideoCapture(0)

    ret, frame = cap.read()

    cap.release()

    if not ret:

        return jsonify({
            "name": "Unknown"
        })

    try:

        result = DeepFace.find(
            img_path=frame,
            db_path="dataset",
            enforce_detection=False,
            silent=True
        )

        name = "Unknown"

        if len(result) > 0:

            data = result[0]

            if len(data) > 0:

                identity = data.iloc[0]["identity"]

                name = os.path.basename(
                    os.path.dirname(identity)
                )

        return jsonify({
            "name": name
        })

    except Exception:

        return jsonify({
            "name": "Unknown"
        })

if __name__ == "__main__":

    app.run(debug=True)