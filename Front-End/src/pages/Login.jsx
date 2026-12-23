import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // Matsaych t-importi l-CSS

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/users/login", { 
        Email: form.email, 
        MotDePasse: form.password 
      });

      // 1. Khzen l-token
      localStorage.setItem("token", res.data.token);
      
      // 2. T-houl l-Dashboard (Machou l-Login mra khra!)
      nav("/dashboard"); 

    } catch (err) {
      // Handle error nqi
      if (err.response) {
        setError(err.response.data.message || "Email ou mot de passe incorrect!");
      } else {
        setError("Problemem de connexion avec Server.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ... (l-importat dialk bhal dima)

return (
  <div className="login-page-wrapper">
    <div className="login-card">
      <div className="text-center mb-4">
        <h2 className="text-dark-custom">TENMAR</h2>
        <p className="text-muted-custom">Entrer votre informations</p>
      </div>

      {error && (
        <div className="alert alert-danger py-2 text-center" style={{ fontSize: '14px', borderRadius: '10px' }}>
          {error}
        </div>
      )}

      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Email Address</label>
          <input
            name="email"
            type="email"
            className="form-control"
            placeholder="name@company.com"
            required
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Password</label>
          <input
            name="password"
            type="password"
            className="form-control"
            placeholder="••••••••"
            required
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-login w-100 d-flex align-items-center justify-content-center"
          disabled={loading}
        >
          {loading ? (
            <span className="spinner-border spinner-border-sm me-2"></span>
          ) : "Se connecter"}
        </button>
      </form>

      <div className="text-center mt-4">
        <small className="text-muted-custom">
          Mot de passe oublier? <a href="#" className="text-primary text-decoration-none fw-bold">Help</a>
        </small>
      </div>
      
      <p className="text-center mt-4 footer-text">
        &copy; 2026 TENMAR Management System.
      </p>
    </div>
  </div>
);
}