import { Routes, Route, Navigate } from 'react-router-dom';

import { HomePage } from './pages/HomePage.jsx';
import { ModulesPage } from './pages/ModulesPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="modules/:modulesId" element={<ModulesPage />} />
      <Route path="/modules" element={<Navigate to={`/modules/1`} replace />} />
    </Routes>
  );
}
