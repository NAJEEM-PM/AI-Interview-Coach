import "../styles/Components.css";

function QuestionCard({ number, question }) {

    return (

        <div
            className="question-card"
            style={{
                animationDelay: `${number * 0.15}s`
            }}
        >

            <div className="question-number">

                {number}

            </div>

            <div className="question-text">

                {question}

            </div>

        </div>

    );

}

export default QuestionCard;