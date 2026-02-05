import * as React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Link,
  Stack,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

const navItems = [
  'Personal',
  'Wealth Management',
  'Business',
  'Corporate & Commercial',
  'Institutional',
  'Support',
  'Locations'
];

export default function TopNav() {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar color="inherit" elevation={1} position="sticky" sx={{ py: 1 }}>
      <Toolbar sx={{ gap: 2 }}>
        {/* Logo */}
        <Typography
          variant="h6"
          aria-label="Brand Home"
          sx={{
            color: 'primary.main',
            fontWeight: 800,
            // center and enlarge on small screens
            position: { xs: 'absolute', lg: 'static' },
            left: { xs: '50%', lg: 'auto' },
            transform: { xs: 'translateX(-50%)', lg: 'none' },
            fontSize: { xs: '3.25rem', sm: '3rem', md: '3rem' },
            zIndex: 1100,
          }}
        >
          us<span style={{ color: '#e4002b' }}>bank</span>
        </Typography>

        {/* Mobile: hamburger menu (xs - lg) */}
        <Box sx={{ display: { xs: 'flex', lg: 'none' }, ml: 2 }}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="open navigation menu"
            aria-controls={open ? 'topnav-menu' : undefined}
            aria-haspopup="true"
            onClick={handleMenuOpen}
            size="large"
          >
            <MenuIcon />
          </IconButton>
          <Menu
            id="topnav-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          >
            {navItems.map((label) => (
              <MenuItem key={label} onClick={handleMenuClose}>
                {label}
              </MenuItem>
            ))}
          </Menu>
        </Box>

        {/* Primary nav (desktop) */}
        <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 2, ml: 3, flexWrap: 'wrap' }}>
          {navItems.map((label) => (
            <Link
              key={label}
              underline="none"
              color="text.primary"
              sx={{
                fontWeight: 600,
                '&:hover': { color: 'primary.main' },
                whiteSpace: 'nowrap',
              }}
              role="link"
              tabIndex={0}
            >
              {label}
            </Link>
          ))}
        </Box>

        <Box sx={{ flexGrow: 1 }} />

      </Toolbar>
    </AppBar>
  );
}