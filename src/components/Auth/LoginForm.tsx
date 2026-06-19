import { useState } from "react";

import "./LoginForm.css";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-form-wrapper">
      <div className="login-card">

        <div className="lock-circle">
          <LockOutlinedIcon />
        </div>

        <h2 className="login-title">
          Welcome Back!
        </h2>

        <p className="login-subtitle">
          Sign in to continue to your account
        </p>

        <label>Email Address</label>

        <div className="input-wrapper">
          <EmailOutlinedIcon />
          <input
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <label>Password</label>

        <div className="input-wrapper">
          <LockIcon />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
          />

          <button
            type="button"
            className="eye-btn"
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? (
              <VisibilityOff />
            ) : (
              <Visibility />
            )}
          </button>
        </div>

        <div className="options-row">
          <label className="remember-me">
            <input type="checkbox" />
            Remember me
          </label>

          <span className="forgot-password">
            Forgot Password?
          </span>
        </div>

        <button className="sign-in-btn">
          Sign In
        </button>

        <p className="bottom-text">
          Don't have an account?
          <span>
            Contact your administrator
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;