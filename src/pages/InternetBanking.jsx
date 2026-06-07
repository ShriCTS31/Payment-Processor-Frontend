import * as React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import VpnKeyIcon from '@mui/icons-material/VpnKey';

// Zod validation schema
const bankingLoginSchema = z.object({
  customerId: z
    .string()
    .uuid('Customer ID must be a valid UUID')
    .min(1, 'Customer ID is required'),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
  role: z
    .string()
    .min(1, 'Role is required'),
});

export default function InternetBanking() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [errorMsg, setErrorMsg] = React.useState('');

  // Get customerId from query params if available
  const customerIdParam = searchParams.get('customerId') || '';

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(bankingLoginSchema),
    mode: 'onBlur',
    defaultValues: {
      customerId: customerIdParam,
      username: '',
      password: '',
      role: 'customer',
    },
  });

  const onSubmit = async (data) => {
    try {
      setErrorMsg('');

      // Build query string
      const queryParams = new URLSearchParams({
        customerId: data.customerId,
        username: data.username,
        password: data.password,
        role: data.role,
      });

      // Send request to backend
      const response = await fetch(
        `http://localhost:8090/UsersOnboarding/users?${queryParams.toString()}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Login failed: ${response.status}`);
      }

      // Safely handle possibly-empty/non-JSON responses
      const text = await response.text();
      const contentType = response.headers.get('content-type') || '';
      let result = null;
      if (text) {
        if (contentType.includes('application/json')) {
          try {
            result = JSON.parse(text);
          } catch (err) {
            console.warn('Failed to parse JSON response', err);
            result = text;
          }
        } else {
          // Try parse as JSON; if it fails, keep raw text
          try {
            result = JSON.parse(text);
          } catch {
            result = text;
          }
        }
      } else {
        result = null; // empty body but 200 OK
      }

      console.log('Internet Banking login successful:', result);

      // Navigate to AccountSuccess with internet banking data
      navigate('/account-success', {
        state: {
          successData: { ...data, result },
        },
      });
    } catch (error) {
      console.error('Login error:', error);
      setErrorMsg(error.message || 'Login failed. Please try again.');
    }
  };

  const handleReset = () => {
    reset({
      customerId: customerIdParam,
      username: '',
      password: '',
      role: 'customer',
    });
    setErrorMsg('');
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: { xs: 2, md: 4 } }}>
        {/* Page Title */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <VpnKeyIcon sx={{ fontSize: 50, color: 'primary.main', mb: 1 }} />
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            Internet Banking
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Access your account securely with your credentials.
          </Typography>
        </Box>

        {/* Error Alert */}
        {errorMsg && (
          <Alert severity="error" onClose={() => setErrorMsg('')} sx={{ mb: 3 }}>
            {errorMsg}
          </Alert>
        )}

        {/* Form Container */}
        <Paper elevation={1} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2 }}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2}>
                {/* Customer ID */}
                <Controller
                  name="customerId"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Customer ID"
                      variant="outlined"
                      fullWidth
                      placeholder="00000000-0000-0000-0000-000000000000"
                      error={Boolean(errors.customerId)}
                      helperText={errors.customerId?.message || 'Enter your unique customer ID (UUID)'}
                      aria-invalid={Boolean(errors.customerId)}
                      required
                      disabled={!!customerIdParam}
                    />
                  )}
                />

                {/* Username */}
                <Controller
                  name="username"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Username"
                      variant="outlined"
                      fullWidth
                      error={Boolean(errors.username)}
                      helperText={errors.username?.message}
                      aria-invalid={Boolean(errors.username)}
                      required
                    />
                  )}
                />

                {/* Password */}
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Password"
                      type="password"
                      variant="outlined"
                      fullWidth
                      error={Boolean(errors.password)}
                      helperText={errors.password?.message}
                      aria-invalid={Boolean(errors.password)}
                      required
                    />
                  )}
                />

                {/* Role */}
                <Controller
                  name="role"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Role"
                      variant="outlined"
                      fullWidth
                      placeholder="e.g., customer, admin"
                      error={Boolean(errors.role)}
                      helperText={errors.role?.message}
                      aria-invalid={Boolean(errors.role)}
                      required
                    />
                  )}
                />

                {/* Form Buttons */}
                <Stack spacing={1.5} sx={{ mt: 3 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isSubmitting || !isValid}
                    sx={{ py: 1.5 }}
                  >
                    {isSubmitting ? 'Creating...' : 'Create Internet Banking Account'}
                  </Button>

                  <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={handleReset}
                    sx={{ py: 1.5 }}
                  >
                    Clear
                  </Button>

                  <Button
                    type="button"
                    variant="text"
                    color="secondary"
                    fullWidth
                    onClick={() => navigate('/')}
                  >
                    Back to Home
                  </Button>
                </Stack>
              </Stack>
            </form>
          </Paper>
        </Box>
      </Container>
    );
  }
