import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import "./loginSignup.css";
import axios from "axios";

import user_icon from "../assets/user.svg";
import mail_icon from "../assets/mail.svg";
import password_icon from "../assets/password.svg";

const loginSignup = () => {
  const [action, setAction] = useState("Sign Up");

  const [role, setRole] = useState("user");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Used to hide Sign Up button after successful registration
  const [isRegistered, setIsRegistered] = useState(false);

  const navigate = useNavigate();

  // =========================
  // REGISTER
  // =========================
  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        {
          name,
          email,
          password,
          role,
        },
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      // Success message
      alert("User signed up successfully!");

      // Hide Sign Up button
      setIsRegistered(true);

      // Switch to Login
      setAction("Login");

      // Clear inputs
      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.log(
        "Signup error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Something went wrong during signup."
      );
    }
  };

  // =========================
  // LOGIN
  // =========================
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      // Get role from backend
      const userRole = res.data.user.role;

      // Navigate according to role
      if (userRole === "user") {
        navigate("/userpost");
      } else if (userRole === "artist") {
        navigate("/artistpost");
      }

    } catch (error) {
      console.log(
        "Login error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Invalid email or password."
      );
    }
  };

  return (
    <div className="container">

      {/* =========================
          HEADER
      ========================= */}
      <div className="header">

        <div className="text">
          {action}
        </div>

        <div className="underline"></div>

      </div>


      {/* =========================
          INPUTS
      ========================= */}
      <div className="inputs">

        {/* NAME - Only Signup */}
        {action === "Login" ? (
          <div></div>
        ) : (
          <div className="input">

            <img
              src={user_icon}
              alt="User Icon"
            />

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

          </div>
        )}


        {/* EMAIL */}
        <div className="input">

          <img
            src={mail_icon}
            alt="Mail Icon"
          />

          <input
            type="email"
            placeholder="Email Id"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

        </div>


        {/* PASSWORD */}
        <div className="input">

          <img
            src={password_icon}
            alt="Password Icon"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

        </div>


        {/* ROLE - Only Signup */}
        {action === "Login" ? (
          <div></div>
        ) : (
          <div className="input2">

            <div className="select-role">
              Select Your Role:
            </div>

            <select
              className="role"
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
            >

              <option value="user">
                User
              </option>

              <option value="artist">
                Artist
              </option>

            </select>

          </div>
        )}

      </div>


      {/* =========================
          BUTTONS
      ========================= */}
      <div className="submit-container">

        {/* SIGN UP BUTTON */}
        {!isRegistered && action === "Sign Up" && (
          <button
            type="button"
            className="submit"
            onClick={handleRegister}
          >
            Sign up
          </button>
        )}


        {/* LOGIN BUTTON */}
        <button
          type="button"
          className={
            action === "Sign Up"
              ? "submit gray"
              : "submit"
          }
          onClick={() => {

            if (action === "Login") {
              handleLogin();
            } else {
              setAction("Login");
            }

          }}
        >
          Login
        </button>

      </div>

    </div>
  );
};

export default loginSignup;

