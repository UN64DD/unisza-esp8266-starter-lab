import { Routes, Route, Navigate } from 'react-router-dom';
import { ProgressProvider } from './hooks/useProgress';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Introduction from './pages/Introduction';
import Hardware from './pages/Hardware';
import SoftwareSetup from './pages/SoftwareSetup';
import ModulePage from './pages/ModulePage';
import ProjectPage from './pages/ProjectPage';
import PinoutReference from './pages/PinoutReference';
import CodeLibrary from './pages/CodeLibrary';
import CircuitDiagrams from './pages/CircuitDiagrams';
import Downloads from './pages/Downloads';
import Troubleshooting from './pages/Troubleshooting';
import Assessment from './pages/Assessment';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <ProgressProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />

          <Route path="/getting-started/introduction" element={<Introduction />} />
          <Route path="/getting-started/hardware" element={<Hardware />} />
          <Route path="/getting-started/software" element={<SoftwareSetup />} />

          <Route path="/modules/:slug" element={<ModulePage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />

          <Route path="/resources/pinout" element={<PinoutReference />} />
          <Route path="/resources/code" element={<CodeLibrary />} />
          <Route path="/resources/circuits" element={<CircuitDiagrams />} />
          <Route path="/resources/downloads" element={<Downloads />} />

          <Route path="/troubleshooting" element={<Troubleshooting />} />
          <Route path="/assessment" element={<Assessment />} />

          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}
