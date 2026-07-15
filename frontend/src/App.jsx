import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard/Dashboard";
import HCP from "./pages/HCP/HCP";
import LogInteraction from "./pages/LogInteraction/LogInteraction";
import AIInsights from "./pages/AIInsights/AIInsights";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/hcp" element={<HCP />} />
      <Route path="/log-interaction" element={<LogInteraction />} />
      <Route path="/ai-insights" element={<AIInsights />} />
    </Routes>
  );
}

export default App;