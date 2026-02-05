import * as React from 'react';
import {
  Card, CardContent, Typography, TextField, Button, Stack, FormControlLabel,
  Checkbox, Link, Divider
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import KeyIcon from '@mui/icons-material/Key';

export default function LoginCard() {
  const [values, setValues] = React.useState({ username: '', password: '', remember: false });

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: field === 'remember' ? e.target.checked : e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: integrate with auth API
    alert(`Logging in as ${values.username || '(no username)'}`);
  };

  return (
    <Card elevation={0} sx={{ height: '100%', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
      <CardContent component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
          Account login
        </Typography>

        <Stack spacing={1.5}>
          <TextField
            label="Username"
            size="small"
            value={values.username}
            onChange={handleChange('username')}
            autoComplete="username"
            InputLabelProps={{ shrink: true }}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={values.remember}
                onChange={handleChange('remember')}
                size="small"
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
          />

          <Button type="submit" startIcon={<LoginIcon />}>
            Log in with password
          </Button>

          <Stack spacing={0.5} sx={{ mt: 1 }}>
            <Link underline="hover" color="primary.main">Forgot username or password</Link>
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