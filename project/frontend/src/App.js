import { useState } from "react";
import "./App.css";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

function App() {
  const [login, setLogin] = useState(true);
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = login ? `${API_BASE}/admin/login` : `${API_BASE}/admin/register`;
      const payload = login ? { email: form.email, password: form.password } : form;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setMessage(data.message || (res.ok ? "Success" : "Error"));
      if (res.ok) setForm({ username: "", email: "", password: "", confirmPassword: "" });
    } catch (err) {
      setMessage(err.message || "Network error");
    }
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>{login ? "Login" : "Create Account"}</h2>
        <p>Welcome! Please enter your details.</p>

        <form onSubmit={handleSubmit}>
          {!login && (
            <input name="username" value={form.username} onChange={handleChange} type="text" placeholder="Full Name" required />
          )}

          <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email Address" required />

          <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required />

          {!login && (
            <input
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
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

          <button type="submit">{login ? "Login" : "Sign Up"}</button>
        </form>

        {message && <p style={{ marginTop: 12 }}>{message}</p>}

        <div className="bottom">
          {login ? (
            <>
              Don't have an account?
              <span onClick={() => { setLogin(false); setMessage(''); }}> Sign Up</span>
            </>
          ) : (
            <>
              Already have an account?
              <span onClick={() => { setLogin(true); setMessage(''); }}> Login</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;