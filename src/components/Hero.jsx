import * as React from 'react';
import { Grid, Box, useTheme, useMediaQuery } from '@mui/material';
import PromoCard from './PromoCard';
import LoginCard from './LoginCard';
import heroImg from '../assets/hero.jpg';

export default function Hero() {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  // Tunable heights so the visual weight feels balanced on md+ screens
  const imageHeight = { xs: 220, sm: 320, md: 380 };

  return (
    <Grid
      container
      spacing={{ xs: 2, md: 3 }}
      sx={{ mt: { xs: 1, md: 2 } }}
      alignItems="stretch"
    >
      {/* Left column: PromoCard overlapping image */}
      <Grid item xs={12} md={3}>
        <Box sx={{ position: 'relative' }}>
          {/* Image as background */}
          <Box
            sx={{
              height: imageHeight,
              width: '100%',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box
              component="img"
              src={heroImg}
              alt="Lifestyle hero banner"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                display: 'block',
              }}
            />
          </Box>

          {/* PromoCard overlapping on top */}
          <Box
            sx={{
              position: 'absolute',
              top: { xs: 10, md: 20 },
              left: { xs: 10, md: 20 },
              right: { xs: 10, md: 20 },
              zIndex: 10,
              
            }}
          >
            <PromoCard />
          </Box>
        </Box>
      </Grid>

      {/* Center spacer (adjust width as you like) */}
      <Grid item xs={12} md={6}>
        {/* Intentionally empty to replicate the large center area.
            You can later place marketing content/feature highlights here. */}
        <Box
          sx={{
            height: isMdUp ? imageHeight : 0, // keeps vertical rhythm on md+
            borderRadius: 2,
          }}
        />
      </Grid>

      {/* Right login card */}
      <Grid item xs={12} md={3}>
        <LoginCard />
      </Grid>
    </Grid>
  );
}