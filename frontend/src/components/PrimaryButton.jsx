import "../styles/Components.css";

function PrimaryButton({ children, onClick }) {

    return (

        <button

            className="primary-btn"

            onClick={onClick}

        >

            {children}

        </button>

    );

}

export default PrimaryButton;