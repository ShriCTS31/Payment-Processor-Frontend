import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Icon,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function AccountSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  // Redirect to home if no data
  React.useEffect(() => {
    if (!state || !state.accountResult) {
      navigate('/');
    }
  }, [state, navigate]);

  if (!state || !state.accountResult) {
    return null;
  }

  const { customerResult, accountResult, form } = state;

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: { xs: 2, md: 4 } }}>
        {/* Success Icon */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 800, mt: 2, mb: 1 }}>
            Account Created Successfully!
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Your account is now active and ready to use.
          </Typography>
        </Box>

        {/* Account Details Cards */}
        <Stack spacing={2}>
          {/* Customer Information Card */}
          <Card elevation={1} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
                Customer Information
              </Typography>
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">
                    Name:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {form?.firstName} {form?.lastName}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">
                    Customer ID:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, wordBreak: 'break-all' }}>
                    {customerResult}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">
                    City:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {form?.city}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Phone:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {form?.phoneNumber}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          {/* Account Details Card */}
          <Card elevation={1} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
                Account Details
              </Typography>
              <Stack spacing={1.5}>
                {Object.entries(accountResult || {}).map(([key, value]) => (
                  <Box key={key} sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        wordBreak: 'break-all',
                        textAlign: 'right',
                        maxWidth: '50%',
                      }}
                    >
                      {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          {/* Form Data Card */}
          <Card elevation={1} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
                Registration Details
              </Typography>
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">
                    Address:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, textAlign: 'right', maxWidth: '50%' }}>
                    {form?.address}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">
                    City:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {form?.city}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">
                    Date of Birth:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {form?.dob}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">
                    Account Type:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                    {form?.accountType}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">
                    Initial Balance:
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ${form?.accountBalance}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        {/* Action Buttons */}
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
      </Box>
    </Container>
  );
}
