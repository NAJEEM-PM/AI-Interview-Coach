import "./../styles/Generate.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Generate() {

  const [role, setRole] = useState("");

  const navigate = useNavigate();

 function generate() {

  if (role.trim() === "") {
    alert("Please enter a job role.");
    return;
  }

  localStorage.setItem("role", role);

  navigate("/loading");

}
  return (

    <div className="generate-page">

      <div className="generate-card">

        <span className="small-tag">
          AI Interview Generator
        </span>

        <h1>
          Generate Interview Questions
        </h1>

        <p>

          Enter your desired job role below.

          Our AI will generate realistic interview
          questions to help you prepare.

        </p>

        <input

          type="text"

          placeholder="Example: Software Engineer"

          value={role}

          onChange={(e) => setRole(e.target.value)}

        />

        <button onClick={generate}>

          Generate with AI

        </button>

      </div>

    </div>

  );

}

export default Generate;