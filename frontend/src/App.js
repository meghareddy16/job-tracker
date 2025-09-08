// import React from 'react';
// import JobList from './components/JobList';

// function App() {
//   return (
//     <div className="flex items-center justify-center h-screen bg-blue-100">
//       {/* <h1 className="text-2xl font-bold p-4">Job Tracker</h1> */}
//       <JobList />
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import JobList from "./components/JobList";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Default route → Login */}
          <Route path="/" element={<Navigate to="/login" />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/jobs"
            element={
              <PrivateRoute>
                <JobList />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
