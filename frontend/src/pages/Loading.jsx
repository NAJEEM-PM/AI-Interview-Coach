import "./../styles/Loading.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AnimatedBackground from "../components/AnimatedBackground";
import GlassCard from "../components/GlassCard";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

function Loading() {

    const navigate = useNavigate();

    const [status, setStatus] = useState("Analyzing your role...");

    useEffect(() => {

        const messages = [
            "Analyzing your role...",
            "Understanding industry requirements...",
            "Generating personalized interview questions...",
            "Finalizing AI response..."
        ];

        let index = 0;

        const interval = setInterval(() => {

            index++;

            if(index < messages.length){

                setStatus(messages[index]);

            }

        },1200);

        async function fetchQuestions(){

            try{

                const role = localStorage.getItem("role");

                const response = await fetch(
                    `http://127.0.0.1:8000/questions?role=${role}`
                );

                const data = await response.json();

                localStorage.setItem(
                    "questions",
                    data.questions
                );

                clearInterval(interval);

                navigate("/questions");

            }

            catch(error){

                console.log(error);

                clearInterval(interval);

                alert("Unable to connect to AI.");

            }

        }

        fetchQuestions();

        return ()=>clearInterval(interval);

    },[]);

    return(

        <div className="loading-page">

            <AnimatedBackground />

            <GlassCard>

                <LoadingSpinner />

                <PageHeader

                    badge="Google Gemini AI"

                    title="Preparing Your Interview"

                    subtitle={status}

                />

                <div className="progress">

                    <div className="progress-bar"></div>

                </div>

                <div className="loading-footer">

                    Please wait while AI creates personalized interview questions for you.

                </div>

            </GlassCard>

        </div>

    );

}

export default Loading;