import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Stack,
  Typography,
  Button,
  Grid,
  Paper,
} from '@mui/material';
import { LogoutOutlined as LogoutIcon, SwapHoriz as TransactionIcon } from '@mui/icons-material';
import InfoCard from '../components/InfoCard';
import BalanceCard from '../components/BalanceCard';

export default function UserDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  // Redirect to home if no auth data
  React.useEffect(() => {
    if (!state || !state.accessToken || !state.customerId) {
      navigate('/');
    }
  }, [state, navigate]);

  if (!state || !state.accessToken || !state.customerId) {
    return null;
  }

  const { accessToken, tokenType, customerId, userDetails } = state;

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: { xs: 3, md: 4 } }}>
        {/* Header with Logout */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, letterSpacing: '-0.5px' }}>
                Welcome back, {userDetails?.firstName}
              </Typography>
          <Button
            size="small"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{ 
              textTransform: 'none',
              color: 'text.secondary',
              '&:hover': { color: 'text.primary' }
            }}
          >
            Sign out
          </Button>
        </Box>

        {/* 3-Column Layout */}
        <Grid container spacing={3}>
          {/* LEFT COLUMN - Profile Details */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              
              {userDetails && (
                <InfoCard
                  title="Profile"
                  data={{
                    'Full Name': `${userDetails.firstName} ${userDetails.lastName}`,
                    'Customer ID': userDetails.customer_id,
                    'Phone': userDetails.phoneNumber,
                    'Date of Birth': userDetails.dob,
                    'Address': userDetails.address,
                    'City': userDetails.city,
                  }}
                  formatKey={(key) => key}
                />
              )}
            </Box>
          </Grid>

          {/* CENTER COLUMN - Balance & Account Card (component) */}
          <Grid item xs={12} md={4}>
            <BalanceCard account={userDetails?.accountDetailsDto} />
          </Grid>

          {/* RIGHT COLUMN - Quick Actions */}
          <Grid item xs={12} md={4}>

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, letterSpacing: '-0.5px' }}>
                  Quick Actions
                </Typography>
                <Stack spacing={2}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => navigate('/open-account')}
                    sx={{
                      py: 2,
                      textTransform: 'none',
                      fontWeight: 600,
                      borderRadius: 2,
                      fontSize: '0.95rem',
                    }}
                  >
                    Open Account
                  </Button>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<TransactionIcon />}
                    onClick={() => navigate('/make-transaction', { state: { 
                      accounts: Array.isArray(userDetails?.accountDetailsDto) ? userDetails.accountDetailsDto : [userDetails?.accountDetailsDto],
                      accessToken,
                      tokenType,
                    } })}
                    sx={{
                      py: 2,
                      textTransform: 'none',
                      fontWeight: 600,
                      borderRadius: 2,
                      fontSize: '0.95rem',
                    }}
                  >
                    Make Transaction
                  </Button>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
