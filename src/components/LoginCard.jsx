import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card, CardContent, Typography, TextField, Button, Stack, FormControlLabel,
  Checkbox, Link, Divider, Box, Alert
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import KeyIcon from '@mui/icons-material/Key';
import VpnKeyIcon from '@mui/icons-material/VpnKey';

export default function LoginCard() {
  const navigate = useNavigate();
  const [values, setValues] = React.useState({ username: '', password: '', remember: false });
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: field === 'remember' ? e.target.checked : e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      // Step 1: Call auth/login endpoint with query parameters
      const queryParams = new URLSearchParams({
        username: values.username,
        password: values.password,
        role: 'USER',
      });

      const authResponse = await fetch(`http://localhost:8070/auth/login?${queryParams.toString()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!authResponse.ok) {
        throw new Error(`Login failed: ${authResponse.status}`);
      }

      // Safely parse auth response
      const authText = await authResponse.text();
      let authResult = null;
      if (authText) {
        try {
          authResult = JSON.parse(authText);
        } catch {
          setErrorMsg('Invalid response from server');
          setIsLoading(false);
          return;
        }
      }

      if (!authResult || !authResult.accessToken || !authResult.customerId) {
        throw new Error('Access token or customerId not returned from auth service');
      }

      const { accessToken, tokenType, customerId } = authResult;
      const bearerToken = tokenType ? `${tokenType} ${accessToken}` : `Bearer ${accessToken}`;
      console.log('Auth success:', { customerId, token: accessToken.substring(0, 20) + '...' });
      localStorage.setItem("bearerToken", bearerToken);

      // Step 2: Fetch user details using customerId and bearer token
      console.log('Fetching user details from:', `http://localhost:8090/customer-service/${customerId}`);
      console.log('Bearer token:', bearerToken);

      try {
        const userResponse = await fetch(`http://localhost:8090/customer-service/${customerId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': bearerToken,
          },
        });

        console.log('User response status:', userResponse.status);
        console.log('User response headers:', {
          contentType: userResponse.headers.get('content-type'),
          contentLength: userResponse.headers.get('content-length'),
        });

        if (!userResponse.ok) {
          const errorText = await userResponse.text();
          console.error('User fetch error response:', errorText);
          throw new Error(`Failed to fetch user details: ${userResponse.status} - ${errorText}`);
        }

        // Safely parse user response
        const userText = await userResponse.text();
        console.log('User response text:', userText);

        let userDetails = null;
        if (userText) {
          try {
            userDetails = JSON.parse(userText);
            console.log('Parsed user details:', userDetails);
          } catch (parseErr) {
            console.error('JSON parse error:', parseErr);
            console.error('Failed to parse:', userText.substring(0, 100));
            setErrorMsg('Invalid user data format from server');
            setIsLoading(false);
            return;
          }
        } else {
          console.warn('Empty response body from customer-service');
          userDetails = {};
        }

        console.log('User details fetched successfully:', userDetails);

        // Step 3: Navigate to user dashboard with accessToken, customerId, and user details
        navigate('/user-dashboard', {
          state: {
            accessToken,
            tokenType,
            customerId,
            userDetails,
          },
        });
      } catch (fetchErr) {
        console.error('Fetch error:', fetchErr);
        console.error('Error message:', fetchErr.message);
        setErrorMsg(fetchErr.message || 'Failed to fetch user details');
        setIsLoading(false);
        return;
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrorMsg(error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInternetBanking = () => {
    navigate('/internet-banking');
  };

  return (
    <Card elevation={0} sx={{ height: '100%', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
      <CardContent component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
          Account login
        </Typography>

        <Stack spacing={1.5}>
          {/* Error Alert */}
          {errorMsg && (
            <Alert severity="error" onClose={() => setErrorMsg('')} sx={{ mb: 1 }}>
              {errorMsg}
            </Alert>
          )}

          <TextField
            label="Username"
            size="small"
            value={values.username}
            onChange={handleChange('username')}
            autoComplete="username"
            InputLabelProps={{ shrink: true }}
            disabled={isLoading}
            required
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={values.remember}
                onChange={handleChange('remember')}
                size="small"
                disabled={isLoading}
              />
            }
            label="Remember my username"
          />

          <TextField
            label="Password"
            size="small"
            type="password"
            value={values.password}
            onChange={handleChange('password')}
            autoComplete="current-password"
            InputLabelProps={{ shrink: true }}
            disabled={isLoading}
            required
          />

          <Button 
            type="submit" 
            startIcon={<LoginIcon />}
            disabled={isLoading}
            fullWidth
          >
            {isLoading ? 'Logging in...' : 'Log in with password'}
          </Button>

          <Stack spacing={0.5} sx={{ mt: 1 }}>
            <Link underline="hover" color="primary.main">Forgot username or password</Link>
            <Link underline="hover" color="primary.main" sx={{ cursor: 'pointer' }} onClick={handleInternetBanking}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <VpnKeyIcon sx={{ fontSize: '1rem' }} />
                Open Internet Banking
              </Box>
            </Link>
          </Stack>

          <Divider sx={{ my: 1 }} />
          <Typography variant="caption" color="text.secondary">
            By logging in, you agree to the Online Banking Service Terms.
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}