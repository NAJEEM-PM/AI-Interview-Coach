import "../styles/Components.css";

function PageHeader({

    badge,

    title,

    subtitle

}) {

    return (

        <>

            <span className="page-badge">

                {badge}

            </span>

            <h1 className="page-title">

                {title}

            </h1>

            <p className="page-subtitle">

                {subtitle}

            </p>

        </>

    );

}

export default PageHeader;