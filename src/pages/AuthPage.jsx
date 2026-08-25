// import React, { useState } from "react";
// import { Link, useNavigate, Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const AuthPage = ({ isSignup = false }) => {
//   const { login, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     name: "",
//   });

//   if (isAuthenticated) {
//     return <Navigate to="/home" replace />;
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     login();
//     navigate("/home");
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="auth-card">
//         <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
//         <p className="auth-subtitle">
//           {isSignup ? "Sign up to get started" : "Please log in to continue"}
//         </p>

//         <form onSubmit={handleSubmit} className="auth-form">
//           {isSignup && (
//             <div className="form-group">
//               <label>Full Name</label>
//               <input
//                 type="text"
//                 placeholder="Alex Johnson"
//                 required
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//               />
//             </div>
//           )}
//           <div className="form-group">
//             <label>Email Address</label>
//             <input
//               type="email"
//               placeholder="alex@example.com"
//               required
//               value={formData.email}
//               onChange={(e) =>
//                 setFormData({ ...formData, email: e.target.value })
//               }
//             />
//           </div>
//           <div className="form-group">
//             <label>Password</label>
//             <input
//               type="password"
//               placeholder="••••••••"
//               required
//               value={formData.password}
//               onChange={(e) =>
//                 setFormData({ ...formData, password: e.target.value })
//               }
//             />
//           </div>
//           <button type="submit" className="btn-primary">
//             {isSignup ? "Sign Up" : "Log In"}
//           </button>
//         </form>

//         <p className="auth-switch">
//           {isSignup ? "Already have an account? " : "Don't have an account? "}
//           <Link to={isSignup ? "/login" : "/signup"}>
//             {isSignup ? "Log In" : "Sign Up"}
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default AuthPage;

/**
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 */
import React, { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AuthPage = ({ isSignup = false }) => {
  const { login, signup, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    mobile: "",
  });
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  const handleChange = (e) => {
    setError("");
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      const result = signup(formData);
      if (!result.success) {
        setError(result.message);
        return;
      }
    } else {
      const result = login({
        email: formData.email,
        password: formData.password,
      });
      if (!result.success) {
        setError(result.message);
        return;
      }
    }

    navigate("/home");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
        <p className="auth-subtitle">
          {isSignup ? "Sign up to get started" : "Please log in to continue"}
        </p>

        {error && <div className="error-badge">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isSignup && (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="e.g. Alex Johnson"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="e.g. 9876543210"
                  required
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="alex@example.com"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              required
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-primary">
            {isSignup ? "Sign Up" : "Log In"}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <Link to={isSignup ? "/login" : "/signup"}>
            {isSignup ? "Log In" : "Sign Up"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
