import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CyclePage from './pages/CyclePage';
import Coaching from './pages/Coaching';
import NotFound from './pages/NotFound';
import site from './data/site';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {site.cycles.map((c) => (
          <Route key={c.id} path={c.path} element={<CyclePage cycleId={c.id} />} />
        ))}
        <Route path={site.coaching.path} element={<Coaching />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
