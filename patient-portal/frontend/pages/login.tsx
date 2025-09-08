import React, { useState } from "react";
import { useRouter } from "next/router";
import API from "../lib/api";
import Webcam from "react-webcam";
import styles from "../styles/Login.module.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const webcamRef = React.useRef<any>(null);

  // pages/login.tsx
  const loginWithEmail = async (e: any) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token); // Save token
      router.push("/dashboard"); // redirect
    } catch (err: any) {
      alert("Login failed: " + (err.response?.data?.msg || err.message));
    }
  };

  const loginWithFace = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    try {
      const res = await API.post("/auth/face-login", { image: imageSrc });
      localStorage.setItem("token", res.data.token); // Save token
      router.push("/dashboard"); // redirect
    } catch (err: any) {
      alert("Face login failed: " + (err.response?.data?.msg || err.message));
    }
  };


  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <h2 className={styles.title}>Login</h2>

        {/* Email/Password Login */}
        <form onSubmit={loginWithEmail}>
          <input
            className={styles.input}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className={styles.input}
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className={styles.button}>
            Login with Email
          </button>
        </form>

        <div className={styles.divider}>or</div>

        {/* Face Login */}
        <h3 className={styles.subtitle}>Login with Face</h3>
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={250}
          className={styles.webcam}
        />
        <button onClick={loginWithFace} className={styles.buttonAlt}>
          Login with Face
        </button>

        <p className={styles.switchText}>
          Don’t have an account?{" "}
          <span
            className={styles.link}
            onClick={() => router.push("/register")}
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}
