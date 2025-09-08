import { useState } from "react";
import { useRouter } from "next/router";
import API from "../lib/api";
import styles from "../styles/PatientInfo.module.css"; // New CSS file

export default function PatientInfo() {
  const [fullName, setFullName] = useState("");
  const [parentsName, setParentsName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [mobile, setMobile] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("No token found. Please login.");

      await API.post(
        "/patients/info",
        { fullName, parentsName, dob, gender, mobile, age, address },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Patient information saved successfully!");
      router.push("/dashboard"); // Redirect to login
    } catch (err: any) {
      console.error(err.response?.data || err.message);
      alert(
        "Failed to save patient info: " +
          (err.response?.data?.msg || "Unknown error")
      );
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Patient Information</h2>

        <input
          className={styles.input}
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="Parent's Name"
          value={parentsName}
          onChange={(e) => setParentsName(e.target.value)}
        />
        <input
          className={styles.input}
          type="date"
          placeholder="Date of Birth"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
        <select
          className={styles.input}
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input
          className={styles.input}
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button type="submit" className={styles.button}>
          Submit
        </button>
      </form>
    </div>
  );
}
