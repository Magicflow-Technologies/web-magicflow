import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SolucionesPage } from './pages/SolucionesPage';
import { ArquitecturaPage } from './pages/ArquitecturaPage';
import { CasosPage } from './pages/CasosPage';
import { ContactoPage } from './pages/ContactoPage';
import { DiagnosticoPage } from './pages/DiagnosticoPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/soluciones" element={<SolucionesPage />} />
          <Route path="/arquitectura" element={<ArquitecturaPage />} />
          <Route path="/casos" element={<CasosPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="/diagnostico" element={<DiagnosticoPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
