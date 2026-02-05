import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  TextField,
  Button,
  Alert,
  Grid,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  FormHelperText,
} from '@mui/material';

// Zod validation schema
const accountSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .regex(/^[a-zA-Z\s]+$/, 'First name must contain only letters and spaces'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Last name must contain only letters and spaces'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  phoneNumber: z
    .string()
    .regex(/^[+]?[- 0-9]{10,15}$/, 'Phone number must be 10-15 digits (allow +, spaces, dashes)'),
  accountBalance: z.preprocess((val) => {
    // coerce to number
    if (typeof val === 'string') return Number(val);
    return val;
  }, z.number().min(500, 'Account balance must be at least 500')),
  accountType: z.enum(['saving', 'current']),
  dob: z
    .string()
    .refine(
      (val) => {
        if (!val) return false;
        const date = dayjs(val);
        return date.isBefore(dayjs());
      },
      'Date of birth must be in the past'
    ),
});

export default function OpenAccount() {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    resolver: zodResolver(accountSchema),
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      phoneNumber: '',
      dob: '',
      accountBalance: 500,
      accountType: 'saving',
    },
  });

  const onSubmit = async (data) => {
    try {
      // Data already in YYYY-MM-DD format from DatePicker
      const formattedData = data;

      // Send customer data to backend
      const response = await fetch('http://localhost:8090/customer-service', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Safely handle possibly-empty/non-JSON responses from customer-service
      const text = await response.text();
      const contentType = response.headers.get('content-type') || '';
      let result = null;
      if (text) {
        if (contentType.includes('application/json')) {
          try {
            result = JSON.parse(text);
          } catch (err) {
            console.warn('Failed to parse JSON response from customer-service', err);
            result = text;
          }
        } else {
          try {
            result = JSON.parse(text);
          } catch {
            result = text;
          }
        }
      } else {
        result = null; // empty body but 200 OK
      }

      console.log('Form submitted:', formattedData);
      console.log('Customer-service response:', result);

      // Extract customer id robustly from possible response formats
      let customerId = null;
      if (result == null) {
        // check location header for created resource id
        const locationHeader = response.headers.get('location') || response.headers.get('Location');
        if (locationHeader) {
          const parts = locationHeader.split('/').filter(Boolean);
          customerId = parts[parts.length - 1] || null;
        }
      }
      if (!customerId) {
        if (typeof result === 'object' && result !== null) {
          customerId = result.customerId ?? result.id ?? result;
        } else {
          customerId = result;
        }
      }
      if (!customerId) {
        throw new Error('Customer id not returned from customer-service');
      }

      // Now create account using returned customer id
      const accountPayload = {
        accountBalance: formattedData.accountBalance,
        accountType: formattedData.accountType,
      };

      const accountResp = await fetch(`http://localhost:8090/account-service/account/create/${customerId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(accountPayload),
      });

      if (!accountResp.ok) {
        throw new Error(`Account creation failed: ${accountResp.status}`);
      }

      // Safely parse account service response
      const accountText = await accountResp.text();
      const accountContentType = accountResp.headers.get('content-type') || '';
      let accountResult = null;
      if (accountText) {
        if (accountContentType.includes('application/json')) {
          try {
            accountResult = JSON.parse(accountText);
          } catch (err) {
            console.warn('Failed to parse JSON response from account-service', err);
            accountResult = accountText;
          }
        } else {
          try {
            accountResult = JSON.parse(accountText);
          } catch {
            accountResult = accountText;
          }
        }
      } else {
        accountResult = null; // empty body but 200 OK
      }

      // Navigate to success page with all data
      navigate('/account-success', {
        state: {
          customerResult: result,
          accountResult,
          form: formattedData,
        },
      });
    } catch (error) {
      console.error('Submission error:', error);
      // Handle error - you can add error state and display error alert if needed
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  const handleReset = () => {
    reset();
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: { xs: 2, md: 4 } }}>
        {/* Page Title */}
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Open an account
        </Typography>

        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Tell us a bit about you to get started.
        </Typography>

        {/* Form Container */}
        <Paper elevation={1} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2}>
              {/* First Name */}
              <Controller
                name="firstName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="First name"
                    variant="outlined"
                    fullWidth
                    error={Boolean(errors.firstName)}
                    helperText={errors.firstName?.message}
                    aria-invalid={Boolean(errors.firstName)}
                    required
                  />
                )}
              />

              {/* Last Name */}
              <Controller
                name="lastName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Last name"
                    variant="outlined"
                    fullWidth
                    error={Boolean(errors.lastName)}
                    helperText={errors.lastName?.message}
                    aria-invalid={Boolean(errors.lastName)}
                    required
                  />
                )}
              />

              {/* Address */}
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Address"
                    variant="outlined"
                    fullWidth
                    multiline
                    rows={2}
                    error={Boolean(errors.address)}
                    helperText={errors.address?.message}
                    aria-invalid={Boolean(errors.address)}
                    required
                  />
                )}
              />

              {/* City */}
              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="City"
                    variant="outlined"
                    fullWidth
                    error={Boolean(errors.city)}
                    helperText={errors.city?.message}
                    aria-invalid={Boolean(errors.city)}
                    required
                  />
                )}
              />

              {/* Phone Number */}
              <Controller
                name="phoneNumber"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Phone number"
                    variant="outlined"
                    fullWidth
                    placeholder="+1 (555) 123-4567"
                    error={Boolean(errors.phoneNumber)}
                    helperText={errors.phoneNumber?.message || 'Format: 10-15 digits (allow +, spaces, dashes)'}
                    aria-invalid={Boolean(errors.phoneNumber)}
                    required
                  />
                )}
              />

              {/* Date of Birth */}
              <Controller
                name="dob"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <Box>
                    <DatePicker
                      label="Date of birth"
                      value={value ? dayjs(value) : null}
                      onChange={(date) => {
                        if (date) {
                          onChange(date.format('YYYY-MM-DD'));
                        } else {
                          onChange('');
                        }
                      }}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: Boolean(errors.dob),
                          helperText: errors.dob?.message || 'Select your date of birth',
                          'aria-invalid': Boolean(errors.dob),
                          required: true,
                        },
                      }}
                      maxDate={dayjs().subtract(1, 'day')}
                      format="DD/MM/YYYY"
                    />
                  </Box>
                )}
              />

              {/* Account Balance */}
              <Controller
                name="accountBalance"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Initial account balance"
                    variant="outlined"
                    fullWidth
                    type="number"
                    inputProps={{ min: 500 }}
                    error={Boolean(errors.accountBalance)}
                    helperText={errors.accountBalance?.message || 'Minimum deposit: 500'}
                    aria-invalid={Boolean(errors.accountBalance)}
                    required
                  />
                )}
              />

              {/* Account Type */}
              <Controller
                name="accountType"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Account type"
                    select
                    fullWidth
                    error={Boolean(errors.accountType)}
                    helperText={errors.accountType?.message}
                    aria-invalid={Boolean(errors.accountType)}
                    required
                  >
                    <MenuItem value="saving">Saving</MenuItem>
                    <MenuItem value="current">Current</MenuItem>
                  </TextField>
                )}
              />

              {/* Form Buttons */}
              <Grid container spacing={1.5} sx={{ mt: 2 }}>
                <Grid item xs={12} sm={6}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isSubmitting || !isValid}
                    sx={{ py: 1.5 }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={handleReset}
                    sx={{ py: 1.5 }}
                  >
                    Reset
                  </Button>
                </Grid>
              </Grid>

              {/* Cancel Button */}
              <Button
                type="button"
                variant="text"
                color="secondary"
                fullWidth
                onClick={handleCancel}
                sx={{ mt: 1 }}
              >
                Cancel
              </Button>
            </Stack>
            </form>
          </LocalizationProvider>
        </Paper>
      </Box>
    </Container>
  );
}
