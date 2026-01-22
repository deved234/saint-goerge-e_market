import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginThunk } from "../../features/adminSlice/authSlice";
import { useNavigate } from "react-router-dom";
import { MdLock, MdEmail, MdVisibility, MdVisibilityOff } from "react-icons/md";
import { BiErrorCircle } from "react-icons/bi";
import "./AdminLogin.css";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(loginThunk(form)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        navigate("/admin/profile", { replace: true });
      }
    });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <div className="login-icon">
            <MdLock />
          </div>
          <h2>Admin Portal</h2>
          <p>Enter your credentials to continue</p>
        </div>

        <div className="login-form ltr">
          {error && (
            <div className="error-message">
              <span className="error-icon">
                <BiErrorCircle />
              </span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="form-group ltr">
              <label>Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <MdEmail />
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="admin@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="form-input"
                  dir="ltr"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group ltr">
              <label>Password</label>
              <div className="input-wrapper">
                <span
                  className="input-icon clickable"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  className="form-input"
                  dir="ltr"
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Logging in..
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

