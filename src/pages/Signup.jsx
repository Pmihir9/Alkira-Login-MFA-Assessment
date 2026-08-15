import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// handle user registration and validate email and password 
export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  function validate() {
    // check for error in textbox and show error if issue
    const errors = {};
    if (!email.trim()) errors.email = "Email is required!!";
    else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email address.";

    if (!password) errors.password = "Password is required!!";
    else if (password.length < 6) errors.password = "Password must be at least 6 characters.";

    if (confirmPassword !== password) errors.confirmPassword = "Passwords do not match.";
    // set the error to the fieldErrors state
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }
  //navigate to login page after successuful registration 
  function handleSubmit(e) 
  {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setTimeout(() => navigate("/login"), 1200);
  }
  //return confirmation page if successful registered
  if (submitted)
{
    return (
      <div className="auth-card">
        <h1>Account Created</h1>
        <p className="muted">Redirecting you to login…</p>
      </div>
    );
}

return 
(
    <div className="auth-card">
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit} noValidate>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
          {fieldErrors.email && <p className="error-text">{fieldErrors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} />
          {fieldErrors.password && <p className="error-text">{fieldErrors.password}</p>}
        </div>

        <div className="field">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)} />
          {fieldErrors.confirmPassword && <p className="error-text">{fieldErrors.confirmPassword}</p>}
        </div>

        <button type="submit">Sign Up</button>
      </form>
      <p className="muted">
        Already have an account? <Link to="/login">Log In</Link>
      </p>
    </div>
);
}