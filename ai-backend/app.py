from flask import Flask, Response, render_template_string
import cv2
import csv
from datetime import datetime

app = Flask(__name__)

camera = cv2.VideoCapture(0)

# Simple face detector (works without deepface)
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)

attendance_file = "attendance.csv"

# create file if not exists
try:
    with open(attendance_file, "x", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["Name", "Time"])
except:
    pass

marked = set()

def mark_attendance(name="Student"):
    if name not in marked:
        now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        with open(attendance_file, "a", newline="") as f:
            writer = csv.writer(f)
            writer.writerow([name, now])
        marked.add(name)
        print("Attendance marked:", name)

def generate_frames():
    while True:
        success, frame = camera.read()
        if not success:
            break

        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        faces = face_cascade.detectMultiScale(gray, 1.3, 5)

        for (x, y, w, h) in faces:
            cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
            mark_attendance("Student")

        ret, buffer = cv2.imencode('.jpg', frame)
        frame = buffer.tobytes()

        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

@app.route('/')
def index():
    return render_template_string("""
    <h2>Smart Attendance System</h2>
    <img src="/video_feed" width="720">
    """)

@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

if __name__ == "__main__":
    app.run(debug=True)