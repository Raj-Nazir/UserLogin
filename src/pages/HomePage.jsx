// import React from "react";

// const HomePage = () => {
//   return (
//     <div className="page-card">
//       <h2>Home</h2>
//       <p className="empty-state-text">Welcome to your dashboard.</p>
//     </div>
//   );
// };

// export default HomePage;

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
 */
import React from "react";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="page-card">
      <h2>Home</h2>
      <p className="empty-state-text">
        Welcome{user?.fullName ? `, ${user.fullName}` : ""}!
      </p>
    </div>
  );
};

export default HomePage;
