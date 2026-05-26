import React, { useState } from "react";
import axios from "axios";

function Login({ setIsLoggedIn }) {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
      "https://ecommerce-backend-rojs.onrender.com/api/auth/login"

        {
          username,
          password,
        }
      );

      alert("Login Successful");

      setIsLoggedIn(true);

    } catch (error) {

      console.log(error);

      alert("Login Failed");

    }
  };

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f2f2f2",
      }}
    >

      <form
        onSubmit={handleLogin}
        style={{
          width: "300px",
          padding: "30px",
          borderRadius: "10px",
          backgroundColor: "white",
          boxShadow: "0px 0px 10px lightgray",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >

        <h1
          style={{
            textAlign: "center",
          }}
        >
          Login
        </h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          style={{
            padding: "10px",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={{
            padding: "10px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;