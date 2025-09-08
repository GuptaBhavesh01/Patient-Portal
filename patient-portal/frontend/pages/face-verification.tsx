import React, { useState } from "react";
import Webcam from "react-webcam";
import API from "../lib/api";
import { useRouter } from "next/router";
import styles from "../styles/FaceVerification.module.css";

export default function FaceVerification() {
  const [captured, setCaptured] = useState<string | null>(null);
  const router = useRouter();
  const webcamRef = React.useRef<any>(null);

  const captureFace = (webcamRef: any) => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCaptured(imageSrc);
  };

  const handleSubmit = async () => {
    if (!captured) return alert("Capture your face first.");

    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("No token found. Please register/login first.");

      // Decode token to get userId
      const payload = JSON.parse(atob(token.split(".")[1]));
      const userId = payload.id;

      // Send face image and token to backend
      const res = await API.post(
        "/auth/face-enroll",
        { userId, image: captured },
        { headers: { Authorization: `Bearer ${token}` } } // ✅ include token
      );

      // If backend returns a new token, store it
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      alert("Face enrolled successfully!");
      router.push("/patient-info"); // Redirect to patient info page

    } catch (err: any) {
      console.error(err.response?.data || err.message);
      alert(
        "Face enrollment failed: " +
          (err.response?.data?.msg || "Unknown error")
      );
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Face Verification Setup</h2>

        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={300}
          className={styles.webcam}
        />

        <div className={styles.buttons}>
          <button
            className={styles.button}
            onClick={() => captureFace(webcamRef)}
          >
            Capture
          </button>

          <button className={styles.buttonAlt} onClick={handleSubmit}>
            Submit Face
          </button>
        </div>

        {captured && (
          <div className={styles.preview}>
            <img src={captured} alt="captured face" width={200} />
          </div>
        )}
      </div>
    </div>
  );
}
