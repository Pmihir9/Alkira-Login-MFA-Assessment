    import {useState} from "react";
    import {useNavigate, Link} from "react-router-dom";
    import { useAuth } from "../auth/AuthContext";

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    export default function Login() {

        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
        const [fieldErrors, setFieldErrors] = useState({});
        const { loginWithPassword, error } = useAuth();
        const navigate = useNavigate();
        //check form field and return if ok
        function validate() 
        {
        const errors = {};
        //remove whitespace from email 
        if (!email.trim()) {
        errors.email = "Email is required.";
        } 
        //check if the email is valid using regex
        else if (!EMAIL_REGEX.test(email)) {
        errors.email = "Enter a valid email address.";
        }
        // password is not filled in or not enough char
        if (!password) {
        errors.password = "Password is required.";
        } else if (password.length < 6) {
        errors.password = "Password must be at least 6 characters.";
        }
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    }
    //we stop the browser from auto reloading on submit
    // Check if the form is valid first 
    function handleSubmit(e) {
        e.preventDefault();
        if (!validate()) return;

        const success = loginWithPassword(email, password);
        if (success) {
        navigate("/mfa");
        }
    } 
    return (
    <div className="auth-card">
      <h1>Log In</h1>
      <form onSubmit={handleSubmit} noValidate>
    
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="text"
            value={email}
            //grab from target.value and save it to setEmail
            onChange={(e) => setEmail(e.target.value)}
          />
          {fieldErrors.email && <p className="error-text">{fieldErrors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {fieldErrors.password && <p className="error-text">{fieldErrors.password}</p>}
        </div>

        {error && <p className="error-text error-banner">{error}</p>}

        <button type="submit">Log In</button>
      </form>
      
      <p className="muted">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
      <p className="muted small">
        Demo users: admin@alkira.com / Admin123! (read-write) — viewer@alkira.com / Viewer123! (read-only)
      </p>
    </div>
  );
}       
