import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Stack,
  Typography,
  Button,
  Grid,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoCard from '../components/InfoCard';

export default function AccountSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  // Redirect to home if no data
  React.useEffect(() => {
    if (!state || (!state.accountResult && !state.successData)) {
      navigate('/');
    }
  }, [state, navigate]);

  if (!state || (!state.accountResult && !state.successData)) {
    return null;
  }

  // Determine the type of success (account creation vs internet banking login)
  const isAccountCreation = !!state.accountResult;
  const isInternetBanking = !!state.successData;

  const { customerResult, accountResult, form } = state;
  const { successData } = state;

  const getTitle = () => {
    if (isAccountCreation) return 'Account Created Successfully!';
    if (isInternetBanking) return 'Internet Banking Credential Created Successfully!';
    return 'Operation Successful!';
  };

  const getSubtitle = () => {
    if (isAccountCreation) return 'Your account is now active and ready to use.';
    if (isInternetBanking) return 'Your internet banking credentials have been verified.';
    return '';
  };

  const getActionButtons = () => {
    if (isAccountCreation) {
      return (
        <Grid container spacing={2} sx={{ mt: 3 }}>
          <Grid item xs={12} sm={6}>
            <Button
              variant="contained"
              fullWidth
              onClick={() => navigate('/')}
              sx={{ py: 1.5 }}
            >
              Back to Home
            </Button>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/open-account')}
              sx={{ py: 1.5 }}
            >
              Open Another Account
            </Button>
          </Grid>
        </Grid>
      );
    }

    if (isInternetBanking) {
      return (
        <Stack spacing={1.5} sx={{ mt: 3 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate('/')}
            sx={{ py: 1.5 }}
          >
            Back to Home
          </Button>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => {
              // Reset form and go back to internet banking
              navigate('/internet-banking', { state: null });
            }}
            sx={{ py: 1.5 }}
          >
            Log In Again
          </Button>
        </Stack>
      );
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: { xs: 2, md: 4 } }}>
        {/* Success Icon */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 800, mt: 2, mb: 1 }}>
            {getTitle()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {getSubtitle()}
          </Typography>
        </Box>

        {/* Account Creation Success */}
        {isAccountCreation && (
          <Stack spacing={2}>
            {/* Customer Information Card */}
            <InfoCard
              title="Customer Information"
              data={{
                Name: `${form?.firstName} ${form?.lastName}`,
                'Customer ID': customerResult,
                City: form?.city,
                Phone: form?.phoneNumber,
              }}
              formatKey={(key) => key}
            />

            {/* Account Details Card */}
            <InfoCard
              title="Account Details"
              data={accountResult || {}}
            />

            {/* Form Data Card */}
            <InfoCard
              title="Registration Details"
              data={{
                Address: form?.address,
                City: form?.city,
                'Date of Birth': form?.dob,
                'Account Type': form?.accountType,
                'Initial Balance': `$${form?.accountBalance}`,
              }}
              formatKey={(key) => key}
            />
          </Stack>
        )}

        {/* Internet Banking Success */}
        {isInternetBanking && (
          <Stack spacing={2}>
            {/* Login Credentials Card */}
            <InfoCard
              title="Login Credentials"
              data={{
                'Customer ID': successData?.customerId,
                Username: successData?.username,
                Role: successData?.role,
              }}
              formatKey={(key) => key}
            />

            {/* Server Response Card */}
            {successData?.result && (
              <InfoCard
                title="Server Response"
                data={successData.result}
              />
            )}
          </Stack>
        )}

        {/* Action Buttons */}
        {getActionButtons()}
      </Box>
    </Container>
  );
}
