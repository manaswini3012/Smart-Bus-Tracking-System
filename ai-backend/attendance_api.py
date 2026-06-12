from flask import Flask, jsonify
from flask_cors import CORS
import subprocess

app = Flask(__name__)
CORS(app)

@app.route("/face-login", methods=["POST", "GET"])
def face_login():
    print("\n--- Route Hit: Running login.py Subprocess Cam ---")
    try:
        result = subprocess.check_output(
            ["py", "login.py"],
            text=True
        )
        detected_name = result.strip()
        print("Detected profile response:", detected_name)

        return jsonify({"name": detected_name})
    except Exception as e:
        print("Subprocess Execution Failed:", e)
        return jsonify({"name": "Unknown"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)