import * as React from 'react';
import { Box, Container, Grid, Link, Typography, Stack } from '@mui/material';

const sections = {
  Support: ['Help center', 'Security', 'Contact us'],
  Company: ['About', 'Careers', 'Investor relations'],
};

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', py: 4, mt: 4, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        {/* <Grid container spacing={4} alignItems="flex-start">
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
              us<span style={{ color: '#e4002b' }}>bank</span>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Banking built for modern life — simple, secure, and always nearby.
            </Typography>
        </Grid> */}

        <Box sx={{ mt: 4 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
            © {new Date().getFullYear()} US Bank. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}