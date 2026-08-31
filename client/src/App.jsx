import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Problems from "./pages/Problems";
import ProblemDetails from "./pages/ProblemDetails";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Onboarding from "./pages/Onboarding";
import Contests from "./pages/Contests";
import ContestDetails from "./pages/ContestDetails";
import ContestArena from "./pages/ContestArena";
import Leaderboard from "./pages/Leaderboard";
import Discuss from "./pages/Discuss";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Home Page */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Onboarding */}
        <Route path="/onboarding" element={<Onboarding />} />

        {/* Problems */}
        <Route path="/problems" element={<Problems />} />

        <Route
          path="/problems/:id"
          element={<ProblemDetails />}
        />

        {/* Contests */}
        <Route
          path="/contests"
          element={<Contests />}
        />

        <Route
          path="/contest/:id"
          element={<ContestDetails />}
        />

        <Route
          path="/contest/:id/arena"
          element={<ContestArena />}
        />

        {/* Leaderboard */}
        <Route
          path="/leaderboard"
          element={<Leaderboard />}
        />

        <Route
  path="/discuss"
  element={<Discuss />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;