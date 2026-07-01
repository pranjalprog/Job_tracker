import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      localStorage.setItem("token", "dummy-jwt-token");
      navigate("/dashboard"); 
    }
  };

  return (
    <div className="login-wrapper">
      <div className="container-fluid p-0">
        <div className="row g-0 align-items-center" style={{ minHeight: "100vh" }}>

       
          <div className="col-lg-7 login-left d-none d-lg-flex flex-column justify-content-center align-items-center text-center">
            <div className="content-box">
              <h1>
                Master Your <br />
                <span className="highlight-text">Placements.</span>
              </h1>
              <p>
                Job Tracker helps you manage applications, track interview stages,
                and stay organized during your placement season.
              </p>
              <img
                src="https://illustrations.popsy.co/white/work-from-home.svg"
                alt="Job search illustration"
                className="img-fluid floating-img"
              />
            </div>
          </div>

         
          <div className="col-lg-5 d-flex align-items-center justify-content-center">
            <div className="login-card">
              <div className="text-center mb-5">
                <p className="credentials-text">
                  Enter your credentials to access your dashboard
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3 text-start">
                  <label className="form-label small-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control custom-input"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4 text-start">
                  <label className="form-label small-label">Password</label>
                  <input
                    type="password"
                    className="form-control custom-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button className="btn btn-primary w-100 py-2 fw-bold shadow-sm">
                  Login
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
