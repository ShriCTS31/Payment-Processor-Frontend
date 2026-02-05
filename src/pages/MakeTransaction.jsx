import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Container, Typography, TextField, Button, Select, InputLabel, FormControl, Alert, CircularProgress, Stack, MenuItem } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { SendOutlined as SendIcon, CancelOutlined as CancelIcon } from '@mui/icons-material';

const MEDIUM_OPTIONS = [
  'Cash',
  'Cheque',
  'NEFT',
  'IMPS',
  'UPI',
];

export default function MakeTransaction({ accounts = [] }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { accessToken, tokenType } = location.state || {};
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      transactionDetailsDto: {
        mediumOfTransaction: '',
        description: '',
      }
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      // Prepare payload with single amount split between debit and credit
      const payload = {
        transactionDetailsDto: data.transactionDetailsDto,
        transactionEntriesDto: [
          {
            accountNumber: data.senderAccountNumber,
            transactionAmount: Number(data.transactionAmount),
            transactionType: 'Debit',
          },
          {
            accountNumber: data.receiverAccountNumber,
            transactionAmount: Number(data.transactionAmount),
            transactionType: 'Credit',
          },
        ],
      };
      const bearerToken = localStorage.getItem("bearerToken");
      const response = await fetch('http://localhost:8090/transaction', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': bearerToken,
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `Error: ${response.status}`);
      }
      setSuccess('Transaction successful!');
      reset();
    } catch (err) {
      setError(err.message || 'Transaction failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, letterSpacing: '-0.5px' }}>
          Send Money
        </Typography>
        
        {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>{success}</Alert>}
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2.5}>
            {/* From Account */}
            <Controller
              name="senderAccountNumber"
              control={control}
              rules={{ required: 'Sender account is required' }}
              render={({ field, fieldState: { error: fieldError } }) => (
                <FormControl fullWidth error={!!fieldError}>
                  <InputLabel>From Account</InputLabel>
                  <Select {...field} label="From Account">
                    {accounts.map((acc) => (
                      <MenuItem key={acc.accountNumber} value={acc.accountNumber}>
                        {acc.accountNumber}
                      </MenuItem>
                    ))}
                  </Select>
                  {fieldError && <Typography variant="caption" color="error">{fieldError.message}</Typography>}
                </FormControl>
              )}
            />

            {/* To Account */}
            <Controller
              name="receiverAccountNumber"
              control={control}
              rules={{ required: 'Receiver account is required' }}
              render={({ field, fieldState: { error: fieldError } }) => (
                <TextField
                  {...field}
                  label="To Account Number"
                  fullWidth
                  error={!!fieldError}
                  helperText={fieldError?.message}
                />
              )}
            />

            {/* Amount */}
            <Controller
              name="transactionAmount"
              control={control}
              rules={{ required: 'Amount is required', min: { value: 0.01, message: 'Amount must be greater than 0' } }}
              render={({ field, fieldState: { error: fieldError } }) => (
                <TextField
                  {...field}
                  label="Amount"
                  type="number"
                  fullWidth
                  inputProps={{ step: '0.01', min: '0' }}
                  error={!!fieldError}
                  helperText={fieldError?.message}
                />
              )}
            />

            {/* Medium of Transaction */}
            <Controller
              name="transactionDetailsDto.mediumOfTransaction"
              control={control}
              rules={{ required: 'Medium is required' }}
              render={({ field, fieldState: { error: fieldError } }) => (
                <FormControl fullWidth error={!!fieldError}>
                  <InputLabel>Medium</InputLabel>
                  <Select {...field} label="Medium">
                    {MEDIUM_OPTIONS.map((option) => (
                      <MenuItem key={option} value={option}>{option}</MenuItem>
                    ))}
                  </Select>
                  {fieldError && <Typography variant="caption" color="error">{fieldError.message}</Typography>}
                </FormControl>
              )}
            />

            {/* Description */}
            <Controller
              name="transactionDetailsDto.description"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Description (optional)"
                  fullWidth
                  multiline
                  rows={2}
                  placeholder="Enter transaction description..."
                />
              )}
            />

            {/* Buttons */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                type="submit"
                variant="contained"
                flex={1}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : <SendIcon />}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderRadius: 1,
                  fontSize: '0.95rem',
                  mt: 1,
                  flex: 1,
                }}
              >
                {loading ? 'Processing...' : 'Send Money'}
              </Button>
              <Button
                type="button"
                variant="outlined"
                onClick={() => navigate('/user-dashboard', { state: location.state })}
                disabled={loading}
                startIcon={<CancelIcon />}
                sx={{
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderRadius: 1,
                  fontSize: '0.95rem',
                  mt: 1,
                  flex: 1,
                }}
              >
                Cancel
              </Button>
            </Box>
          </Stack>
        </form>
      </Box>
    </Container>
  );
}
