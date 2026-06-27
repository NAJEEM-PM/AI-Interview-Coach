import "./../styles/Questions.css";
import { useNavigate } from "react-router-dom";

function Questions() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const questions = localStorage.getItem("questions");

    function copyQuestions() {

        navigator.clipboard.writeText(questions);

        alert("Questions copied successfully!");

    }

    return (

        <div className="questions-page">

            <div className="questions-card">

                <span className="badge">

                    AI Generated Questions

                </span>

                <h1>

                    {role}

                </h1>

                <p>

                    Practice these interview questions before your next interview.

                </p>

                <pre>

                    {questions}

                </pre>

                <div className="buttons">

                    <button onClick={copyQuestions}>

                        📋 Copy

                    </button>

                    <button

                        className="secondary"

                        onClick={() => navigate("/generate")}

                    >

                        🔄 Generate Again

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Questions;