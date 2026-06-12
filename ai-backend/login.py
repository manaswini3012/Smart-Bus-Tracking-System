from deepface import DeepFace
import cv2
import os
import time

DATABASE_PATH = "dataset"

cap = cv2.VideoCapture(0)

recognized_name = "Unknown"

while True:

    ret, frame = cap.read()

    if not ret:
        continue

    try:

        result = DeepFace.find(
            img_path=frame,
            db_path=DATABASE_PATH,
            enforce_detection=False,
            silent=True
        )

        if len(result) > 0:

            df = result[0]

            if len(df) > 0:

                identity = df.iloc[0]["identity"]

                recognized_name = os.path.basename(
                    os.path.dirname(identity)
                )

    except Exception as e:
        print(e)

    cv2.putText(
        frame,
        f"Name: {recognized_name}",
        (20, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        (0, 255, 0),
        2
    )

    cv2.putText(
        frame,
        "Press SPACE to mark attendance",
        (20, 100),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        (255, 255, 255),
        2
    )

    cv2.putText(
        frame,
        "Press Q to close",
        (20, 140),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.7,
        (255, 255, 255),
        2
    )

    cv2.imshow("WAYPOINT FACE ATTENDANCE", frame)

    key = cv2.waitKey(1) & 0xFF

    # SPACE = mark attendance
    if key == 32:

        if recognized_name != "Unknown":
            break

    # Q = close
    if key == ord("q"):
        recognized_name = "Unknown"
        break

cap.release()
cv2.destroyAllWindows()

print(recognized_name)