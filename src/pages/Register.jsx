import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Register({ setUser }) {

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const navigate = useNavigate();
  const submitHandler = async (e) => {

    e.preventDefault();

   try {

  const res = await API.post(
    "/auth/register",
    {
      name,
      email,
      password,
    }
  );

  localStorage.setItem(
    "token",
    res.data.token
  );

  localStorage.setItem(
    "user",
    JSON.stringify(res.data.user)
  );

  setUser(res.data.user);

  alert("Registration Successful");

  navigate("/analytics");

} catch(error) {

      alert(
        error.response?.data?.message
      );

    }

  };

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1> Create Account</h1>

        <p>
          Start tracking your finances
        </p>

        <form onSubmit={submitHandler}>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>
              setName(e.target.value)
            }
          />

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
            Register
          </button>

        </form>

        <div className="auth-footer">

          Already have an account?

          <Link to="/">
            Login Here
          </Link>

        </div>

      </div>

    </div>

  );
}

export default Register;