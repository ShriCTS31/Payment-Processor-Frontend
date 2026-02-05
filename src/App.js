import * as React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import TopNav from './components/TopNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import OpenAccount from './pages/OpenAccount';
import AccountSuccess from './pages/AccountSuccess';
import InternetBanking from './pages/InternetBanking';
import UserDashboard from './pages/UserDashboard';
import MakeTransaction from './pages/MakeTransaction';
import { Box, Container } from '@mui/material';


function MakeTransactionWrapper() {
  const location = require('react-router-dom').useLocation();
  const accounts = location.state?.accounts || [];
  return <MakeTransaction accounts={accounts} />;
}

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopNav />
      <Container maxWidth="lg" component="main" sx={{ flex: 1, py: { xs: 2, md: 4 } }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/open-account" element={<OpenAccount />} />
          <Route path="/account-success" element={<AccountSuccess />} />
          <Route path="/internet-banking" element={<InternetBanking />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/make-transaction" element={<MakeTransactionWrapper />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
      <Footer />
    </Box>
  );
}
