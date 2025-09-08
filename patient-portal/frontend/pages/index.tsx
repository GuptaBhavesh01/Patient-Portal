import { useRouter } from "next/router";
import styles from "../styles/Landing.module.css";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Welcome to Patient Portal 🩺</h1>

        {/* Simple 3D rotating model */}
        <div className={styles.model}>
          <div className={styles.cube}>
            <div className={styles.face}>🩺</div>
            <div className={styles.face}>💊</div>
            <div className={styles.face}>🏥</div>
            <div className={styles.face}>🧑‍⚕️</div>
            <div className={styles.face}>📋</div>
            <div className={styles.face}>❤️</div>
          </div>
        </div>

        <button
          className={styles.startButton}
          onClick={() => router.push("/register")}
        >
          Start
        </button>
      </div>
    </div>
  );
}
