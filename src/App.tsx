import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomeDashboard from './components/Home';
import VentWall from './components/Feed';
import AIGuide from './components/AIGuide';
import Onboarding from './components/Onboarding';
import Beacon from './components/Beacon';
import Reflection from './components/Reflection';
import { useLocalStorage } from './hooks/useLocalStorage';
import { User } from './types';

export default function App() {
  const [user, setUser] = useLocalStorage<User | null>('nook-user', null);

  if (!user) {
    return <Onboarding onComplete={setUser} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomeDashboard />} />
          <Route path="feed" element={<VentWall />} />
          <Route path="ai" element={<AIGuide />} />
          <Route path="beacon" element={<Beacon />} />
          <Route path="reflection" element={<Reflection />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

