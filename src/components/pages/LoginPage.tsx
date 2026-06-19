import "./LoginPage.css";

import Footer from "../Auth/Footer";
import LeftSection from "../Auth/LeftSection";
import LoginForm from "../Auth/LoginForm";
import { useTheme } from "../../contexts/ThemeContext";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";

const LoginPage = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="login-page">
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? <DarkModeOutlined /> : <LightModeOutlined />}
      </button>

      <div className="login-container">
        <LeftSection />
        <LoginForm />
      </div>

      <Footer />
    </div>
  );
};

export default LoginPage;