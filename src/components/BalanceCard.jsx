import * as React from 'react';
import { Box, Typography, Stack, Chip } from '@mui/material';

export default function BalanceCard({ account }) {
  const balance = account?.accountBalance ?? 0;
  const type = account?.accountType ?? '';

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 3,
        p: { xs: 2.5, md: 3 },
        mb: 3,
        color: 'white',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        alignItems={{ xs: 'flex-start', md: 'center' }}
        justifyContent="space-between"
        spacing={2}
      >
        <Box>
          <Typography variant="caption" sx={{ textTransform: 'uppercase', opacity: 0.85, fontWeight: 700, letterSpacing: '0.6px' }}>
            Account Balance
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, mt: 0.5 }}>
            ${balance?.toLocaleString?.() ?? balance}
          </Typography>
          {type && (
            <Typography variant="body2" sx={{ opacity: 0.95 }}>
              {type.charAt(0).toUpperCase() + type.slice(1)} Account
            </Typography>
          )}
        </Box>

        <Box sx={{ minWidth: { md: 220 }, width: '100%' }}>
          {account ? (
            <Box sx={{ textAlign: { xs: 'left', md: 'right' } }}>
              <Typography variant="caption" sx={{ display: 'block', opacity: 0.9 }}>
                Account Number
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 700, letterSpacing: '0.2px' }}>
                {account.accountNumber}
              </Typography>

              <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.85 }}>
                Status
              </Typography>
              <Stack direction="row" justifyContent={{ xs: 'flex-start', md: 'flex-end' }} sx={{ mt: 0.5 }}>
                <Chip
                  label={account.accountStatus || 'Unknown'}
                  size="small"
                  sx={{
                    bgcolor: (theme) => (account.accountStatus === 'open' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.06)'),
                    color: 'white',
                    fontWeight: 700,
                  }}
                />
              </Stack>
            </Box>
          ) : (
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                No active account
              </Typography>
            </Box>
          )}
        </Box>
      </Stack>
    </Box>
  );
}
