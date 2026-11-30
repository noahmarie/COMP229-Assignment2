import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../components/CrudManager.css";

const EMAIL_RE = /.+@.+\..+/;

export default function SignUp() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((errs) => ({ ...errs, [name]: "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const errs = {};
    if (!values.name.trim()) errs.name = "Name is required";
    if (!EMAIL_RE.test(values.email.trim())) errs.email = "Enter a valid email address";
    if (values.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (values.confirm !== values.password) errs.confirm = "Passwords do not match";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    try {
      await signup(values.name.trim(), values.email.trim(), values.password);
      navigate("/", { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <h1>Sign Up</h1>
      {serverError && <p className="crud-status error" role="alert">{serverError}</p>}
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input name="name" value={values.name} onChange={handleChange} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label>
          Email
          <input name="email" type="email" value={values.email} onChange={handleChange} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <label>
          Password
          <input name="password" type="password" value={values.password} onChange={handleChange} />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </label>
        <label>
          Confirm password
          <input name="confirm" type="password" value={values.confirm} onChange={handleChange} />
          {errors.confirm && <span className="field-error">{errors.confirm}</span>}
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>
      <p>
        Already registered? <Link to="/signin">Sign in</Link>
      </p>
    </section>
  );
}
