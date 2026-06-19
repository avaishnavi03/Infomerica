import "./LeftSection.css";
import Illustration from "../../assets/login-illustration.png";

const LeftSection = () => {
  return (
    <div className="left-section">
      <img
        src="/logo.png"
        alt="Infomerica Logo"
        className="company-logo"
      />

      <h1 className="left-heading">
        Streamline <span>Hiring.</span>
        <br />
        Build Great <span>Teams.</span>
      </h1>

      <p className="left-description">
        Infomerica ATS helps you attract, track and hire the
        right talent faster with powerful collaboration and
        insights.
      </p>

      <img
        src={Illustration}
        alt="Illustration"
        className="illustration-image"
      />
    </div>
  );
};

export default LeftSection;