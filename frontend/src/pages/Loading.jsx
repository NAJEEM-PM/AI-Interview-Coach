import "./../styles/Loading.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Loading() {

    const navigate = useNavigate();

    useEffect(() => {

        async function fetchQuestions() {

            try {

                const role = localStorage.getItem("role");

                const response = await fetch(
                    `http://127.0.0.1:8000/questions?role=${role}`
                );

                const data = await response.json();

                localStorage.setItem(
                    "questions",
                    data.questions
                );

                navigate("/questions");

            } catch (error) {

                console.log(error);

                alert("Unable to connect to AI.");

            }

        }

        fetchQuestions();

    }, []);

    return (

        <div className="loading-page">

            <div className="loading-card">

                <div className="loader"></div>

                <h1>

                    AI is preparing your interview...

                </h1>

                <p>

                    Analyzing your role...

                </p>

                <div className="progress">

                    <div className="progress-bar"></div>

                </div>

                <span>

                    Google Gemini AI is generating
                    personalized interview questions...

                </span>

            </div>

        </div>

    );

}

export default Loading;