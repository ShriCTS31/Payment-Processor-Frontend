import * as React from 'react';
import {
  Card,
  CardContent,
  Stack,
  Typography,
  Box,
} from '@mui/material';

/**
 * Reusable InfoCard component for displaying key-value pairs
 * @param {string} title - Card title
 * @param {Object} data - Object with key-value pairs to display
 * @param {Function} formatKey - Optional function to format keys (default: camelCase to Title Case)
 * @param {Function} formatValue - Optional function to format values (default: string conversion)
 * @param {boolean} showLastBorder - Whether to show border on last item (default: false)
 */
export default function InfoCard({
  title,
  data,
  formatKey,
  formatValue,
  showLastBorder = false,
}) {
  // Default key formatter: camelCase to Title Case
  const defaultFormatKey = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  // Default value formatter: convert to string
  const defaultFormatValue = (value) => {
    return typeof value === 'object' ? JSON.stringify(value) : String(value);
  };

  const keyFormatter = formatKey || defaultFormatKey;
  const valueFormatter = formatValue || defaultFormatValue;

  // Filter out empty/null values
  const entries = Object.entries(data || {}).filter(([_, value]) => value !== null && value !== undefined);

  if (entries.length === 0) {
    return null;
  }

  return (
    <Card elevation={1} sx={{ borderRadius: 2 }}>
      <CardContent>
        {title && (
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
            {title}
          </Typography>
        )}
        <Stack spacing={1.5}>
          {entries.map(([key, value], index) => (
            <Box
              key={key}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                pb: 1,
                borderBottom:
                  showLastBorder || index < entries.length - 1
                    ? '1px solid'
                    : 'none',
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                {keyFormatter(key)}:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  wordBreak: 'break-all',
                  textAlign: 'right',
                  maxWidth: '50%',
                }}
              >
                {valueFormatter(value)}
              </Typography>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
