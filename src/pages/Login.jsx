import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      setUser(res.data.user);

      alert("Login Successful");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    
    <div className="auth-page">

      <div className="auth-card">

        <h1>Expense Tracker</h1>

        <p>
          Manage your finances smarter
        </p>

        <form onSubmit={submitHandler}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>
              setPassword(e.target.value)
            }
          />

          <button type="submit">
            Login
          </button>

        </form>

        <div className="auth-footer">

          Not registered yet?

          <Link to="/register">
            Register Here
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;