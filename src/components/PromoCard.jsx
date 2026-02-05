import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, Stack, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function PromoCard() {
  const navigate = useNavigate();

  const handleStartNow = () => {
    navigate('/open-account');
  };

  return (
    <Card elevation={0} sx={{ height: '100%', borderRadius: 2, border: '1px solid', borderColor: 'divider', width: { xs: '100%', sm: '150px', md: '180px' }, minHeight: { xs: '150px', sm: '200px', md: '250px' } }}>
      <CardContent>
        <Typography variant="overline" color="text.secondary" sx={{ fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.75rem' } }}>
          Personal Banking
        </Typography>

        <Typography variant="h5" sx={{ mt: 1, fontWeight: 800, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.25rem' } }}>
          Open accounts that reward you
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.875rem' } }}>
          We'll help you earn more with Bank Smartly® Checking and Savings.
        </Typography>

        <Stack direction="column" spacing={0.5} sx={{ mt: 2 }}>
          <Button color="secondary" size="small" endIcon={<ArrowForwardIcon />} sx={{ fontSize: { xs: '0.65rem', sm: '0.75rem', md: '0.875rem' } }} onClick={handleStartNow}>
            Start now
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}