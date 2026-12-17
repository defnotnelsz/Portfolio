import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { StackPage } from './pages/StackPage';
import { useTheme } from './hooks/useTheme';
import { CommandPalette } from './components/CommandPalette';

function NonAboutCommandPalette() {
  const location = useLocation();
  return location.pathname === '/about' ? null : <CommandPalette />;
}

function App() {
  useTheme(); // Initialize dark theme globally
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-zinc-800">
      <Router>
        <NonAboutCommandPalette />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/experience/history" element={<ExperiencePage />} />
          <Route path="/experience" element={<Navigate to="/experience/history" replace />} />
          <Route path="/stack" element={<StackPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
