import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchMe } from './store/slices/authSlice';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PageEditorPage from './pages/PageEditorPage';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      dispatch(fetchMe());
    }
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Authenticated Admin Guard */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/editor/new" element={<PageEditorPage />} />
        <Route path="/editor/:id" element={<PageEditorPage />} />
      </Route>

      {/* Fallback Catch-All */}
      <Route path="*" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
