import "./../styles/Generate.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import AnimatedBackground from "../components/AnimatedBackground";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import PageHeader from "../components/PageHeader";

function Generate() {

  const [role, setRole] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function generate() {

    if (role.trim() === "") {
      setError("Please enter a job role");
      return;
    }

    setError("");

    localStorage.setItem("role", role);

    navigate("/loading");

  }

  return (

    <div className="generate-page">

      <AnimatedBackground />

      <GlassCard>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <PageHeader
          badge="AI Interview Generator"
          title="Generate Personalized Interview Questions"
          subtitle="Enter your dream job role and let our AI generate realistic interview questions tailored specifically for your target position."
        />

        <input
          type="text"
          placeholder="Example: Software Engineer"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setError("");
          }}
        />

        {error && <p className="error-text">{error}</p>}

        <PrimaryButton onClick={generate}>
          ✨ Generate with AI
        </PrimaryButton>

      </GlassCard>

    </div>

  );

}

export default Generate;