import "./../styles/Questions.css";
import { useNavigate } from "react-router-dom";

import AnimatedBackground from "../components/AnimatedBackground";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import PageHeader from "../components/PageHeader";
import QuestionCard from "../components/QuestionCard";

function Questions() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    const questions = localStorage.getItem("questions");

    const questionList = questions
        ? questions
            .split("\n")
            .filter((q) => q.trim() !== "")
        : [];

    function copyQuestions() {

        navigator.clipboard.writeText(questions);

        alert("Questions copied successfully!");

    }

    return (

        <div className="questions-page">

            <AnimatedBackground />

            <GlassCard>

                <PageHeader

                    badge="🤖 AI Generated Questions"

                    title={role}

                    subtitle="Practice these interview questions before your next interview."

                />

                <div className="question-list">

                    {questionList.map((question, index) => (

                        <QuestionCard

                            key={index}

                            number={index + 1}

                            question={question}

                        />

                    ))}

                </div>

                <div className="buttons">

                    <PrimaryButton onClick={copyQuestions}>

                        📋 Copy Questions

                    </PrimaryButton>

                    <PrimaryButton

                        onClick={() => navigate("/generate")}

                    >

                        🔄 Generate Again

                    </PrimaryButton>

                </div>

            </GlassCard>

        </div>

    );

}

export default Questions;