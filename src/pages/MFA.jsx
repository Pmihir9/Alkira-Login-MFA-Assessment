import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, AUTH_STAGE } from "../auth/AuthContext";
import { MOCK_OTP } from "../auth/mockUsers";

export default function MFA() {
    //hold user input in the OTP box
  const [code, setCode] = useState("");
  //stage is to check user login status, verifyMfaCode is to check the code, error - show message from failed login, user is to display their email on the screen
  const { stage, verifyMfaCode, error, user } = useAuth();
  // redirect user to login page if not logged in
  const navigate = useNavigate();
  // empty field error
  const [fieldError, setFieldError] = useState("");
  // confirm otp is correct and if user already logged in and he presses back, it does not make him do the OTP again
  if(stage !== AUTH_STAGE.AWAITING_MFA && stage !== AUTH_STAGE.AUTHENTICATED) {
    navigate("/login", { replace: true });
    return null;
  }
  // stop page reloading on submit and check if code is entered, throw error if null 
  function handleSubmit(e) {
    e.preventDefault();
    if (!code.trim()) {
      setFieldError("Enter the verification code.");
      return;
    }
    setFieldError("");
    const success = verifyMfaCode(code);
    if (success) {
      navigate("/protected");
    }
  }
  // render OTP page with email and code textbox, if code is wrong, show error message, if code is correct, redirect to protected page
  return (
    <div className="auth-card">
      <h1>Verify It's You</h1>
      <p className="muted">
        We sent a 6-digit code to {user?.email}. (This is mocked — the code is{" "}
        <strong>{MOCK_OTP}</strong> for demo purposes.)
      </p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="code">Verification Code</label>
          <input
            id="code"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          {fieldError && <p className="error-text">{fieldError}</p>}
        </div>
        {error && <p className="error-text error-banner">{error}</p>}
        <button type="submit">Verify</button>
      </form>
    </div>
  );
}