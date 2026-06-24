import { useNavigate } from "react-router-dom";
import "./ErrorPage.css"; // Optional: create this for styling consistency

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-box">
        <h1 className="htag">⚠️ Something Went Wrong</h1>
        <p className="ptag">
          We're sorry, but an error occurred. Please try again later.
        </p>
        <button className="retry-button" onClick={() => navigate("/login")}>
          Go Back to Login
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
