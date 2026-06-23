import { useState } from "react";
import "./App.css";

function App() {
  const [login, setLogin] = useState(true);

  return (
    <div className="container">
      <div className="form-box">
        <h2>{login ? "Login" : "Create Account"}</h2>
        <p>Welcome! Please enter your details.</p>

        <form>
          {!login && (
            <input type="text" placeholder="Full Name" required />
          )}

          <input type="email" placeholder="Email Address" required />

          <input type="password" placeholder="Password" required />

          {!login && (
            <input
              type="password"
              placeholder="Confirm Password"
              required
            />
          )}

          {login && (
            <div className="options">
              <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <button type="button" className="link-button">Forgot Password?</button>
            </div>
          )}

          <button type="submit">
            {login ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="bottom">
          {login ? (
            <>
              Don't have an account?
              <span onClick={() => setLogin(false)}> Sign Up</span>
            </>
          ) : (
            <>
              Already have an account?
              <span onClick={() => setLogin(true)}> Login</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;