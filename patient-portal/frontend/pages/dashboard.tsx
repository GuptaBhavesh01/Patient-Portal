import React, { useEffect, useState } from "react";
import API from "../lib/api";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";

// Optional 3D model (Three.js)
const ThreeDModel = dynamic(() => import("../components/ThreeDModel"), { ssr: false });

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [labTests, setLabTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/login");
          return;
        }

        const headers = { Authorization: `Bearer ${token}` };

        // Fetch user
        const res = await API.get("/patients/me", { headers });
        setUser(res.data);

        // // Fetch appointments
        // const apptRes = await API.get("/appointments/my", { headers });
        // setAppointments(apptRes.data);

        // // Fetch lab tests
        // const labsRes = await API.get("/labs/my", { headers });
        // setLabTests(labsRes.data);

        setLoading(false); // ✅ Stop loading
      } catch (err: any) {
        console.error(err.response?.data || err.message);
        localStorage.removeItem("token"); // clear invalid token
        router.push("/login");
      }
    };

    fetchUserData();
  }, [router]);

  if (loading)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading dashboard...</p>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Welcome to Patient Portal</h1>
        <p>Hello, {user?.fullName || user?.email}</p>
      </header>

      <main style={styles.main}>
        {/* 3D Model */}
        <div style={styles.modelCard}>
          <ThreeDModel />
          <p>Interactive Health Model</p>
        </div>

        {/* Upcoming Appointments */}
        <div style={styles.card}>
          <h2>Upcoming Appointments</h2>
          {appointments.length ? (
            <ul>
              {appointments.map((a) => (
                <li key={a._id}>
                  {a.date} - Dr. {a.doctorName} ({a.status})
                </li>
              ))}
            </ul>
          ) : (
            <p>No upcoming appointments</p>
          )}
        </div>

        {/* Latest Lab Tests */}
        <div style={styles.card}>
          <h2>Latest Lab Tests</h2>
          {labTests.length ? (
            <ul>
              {labTests.slice(-5).map((l) => (
                <li key={l._id}>
                  {l.testName}: {l.value} {l.unit} ({l.date})
                </li>
              ))}
            </ul>
          ) : (
            <p>No lab tests yet</p>
          )}
        </div>

        {/* Quick Symptom Checker */}
        <div style={styles.card}>
          <h2>Quick Symptom Checker</h2>
          <p>Enter symptoms for preliminary guidance</p>
          <button style={styles.button} onClick={() => router.push("/symptom-checker")}>
            Start Symptom Checker
          </button>
        </div>
      </main>
    </div>
  );
}

// Inline CSS
const styles: any = {
  container: { minHeight: "100vh", background: "linear-gradient(135deg, #e0f7fa, #e1bee7)", fontFamily: "Arial, sans-serif", padding: "20px" },
  header: { textAlign: "center", marginBottom: "30px" },
  main: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" },
  card: { background: "#fff", padding: "20px", borderRadius: "20px", boxShadow: "0 8px 25px rgba(0,0,0,0.15)", textAlign: "center", animation: "fadeIn 1s ease-in-out" },
  modelCard: { background: "#fff", padding: "20px", borderRadius: "20px", boxShadow: "0 8px 25px rgba(0,0,0,0.15)", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", animation: "fadeIn 1s ease-in-out" },
  button: { padding: "12px 20px", borderRadius: "30px", border: "none", background: "#3f51b5", color: "white", cursor: "pointer", marginTop: "10px", transition: "0.2s" },
};

// Add simple fadeIn keyframes
if (typeof window !== "undefined") {
  const styleSheet = document.styleSheets[0];
  styleSheet.insertRule(
    `@keyframes fadeIn { from {opacity:0; transform: translateY(15px);} to {opacity:1; transform: translateY(0);} }`,
    styleSheet.cssRules.length
  );
}
