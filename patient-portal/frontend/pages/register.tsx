import { useState } from "react";
import { useRouter } from "next/router";
import API from "../lib/api";
import styles from "../styles/Register.module.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", { name, email, password });
      localStorage.setItem("token", res.data.token); // ✅ save token
      alert("Registration successful! Please verify your face.");
      router.push("/face-verification");
    } catch (err: any) {
      console.error(err.response?.data || err.message);
      alert(
        "Registration failed: " +
          (err.response?.data?.msg || "Unknown error")
      );
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Create Your Account</h2>
        <input
          className={styles.input}
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          Register
        </button>
        <p className={styles.switchText}>
          Have an account?{" "}
          <span
            className={styles.link}
            onClick={() => router.push("/login")}
          >
            Login here
          </span>
        </p>
      </form>
    </div>
  );
}
