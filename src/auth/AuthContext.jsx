import { createContext, useState, useContext } from "react";
import { findUser, MOCK_OTP } from "./mockUsers";


//labeled lookup table - ensures theres no confusion between spelling and avoids any misconfusion that can lead to JS breaking
export const AUTH_STAGE ={
    LOGGED_OUT: "logged_out",
    AWAITING_MFA: "awaiting_mfa",
    AUTHENTICATED: "authenticated",
};

export function AuthProvider({ children }) {
    //function that gives a component memory 
    const [stage, setStage] = useState(AUTH_STAGE.LOGGED_OUT);
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");   
    
    // Handle the login process
    function loginWithPassword(email, password) {
        const foundUser = findUser(email, password);
        // if founduser is empty just give error
        if (!foundUser)
        {
            setError("Invalid email or password");
            return false;
        }
        setUser({email: foundUser.email, role: foundUser.role, name: foundUser.name});
        // if the user is found, set the stage to awaiting mfa and clear any previous errors
        setStage(AUTH_STAGE.AWAITING_MFA);
        setError("");
        return true;
    }      
    // Handle the logout process 
    function verifyMfaCode(code)
    {
        // if the code does not match the mock otp, set an error and return false
        if(code !== MOCK_OTP){
            setError("Invalid verification code.");
            return false;
        }
        // if the code matches, set the stage to authenticated and clear any previous errors
        setStage(AUTH_STAGE.AUTHENTICATED);
        setError("");
        return true;
    }
    function logout()
    {
        setUser(null);
        setStage(AUTH_STAGE.LOGGED_OUT);
        setError("");

    }
    //
    const value = {stage, user, error, setError, loginWithPassword, verifyMfaCode, logout};

    //give access to the context to all children components that are wrapped in the provider
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;

 {
}
}
//custom hook to use the auth context
export function useAuth() {
        const ctx =  useContext(AuthContext);
        if (!ctx) {
            throw new Error("useAuth must be used within an AuthProvider");
        }
        return ctx;
}
const AuthContext = createContext(null);
