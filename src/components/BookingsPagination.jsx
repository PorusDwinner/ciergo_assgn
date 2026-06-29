import { Box, Select, MenuItem, Typography, IconButton, Stack, useMediaQuery, useTheme } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

export default function BookingsPagination({ 
  total, 
  page, 
  rowsPerPage, 
  onPageChange, 
  onRowsPerPageChange 
}) {
 
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const start = total === 0 ? 0 : page * rowsPerPage + 1;
  const end = Math.min(total, (page + 1) * rowsPerPage);

  const pages = [];
  
  if (totalPages <= 5) {
    for (let i = 0; i < totalPages; i++) pages.push(i);
  } else {
    pages.push(0, 1, 2, '...', totalPages - 1);
  }

  console.log('===> totalPages : ', totalPages);
  console.log('===> start : ', start);
  console.log('===> end : ', end);

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={1.5}
      alignItems="center"
      justifyContent="space-between"
      sx={{ px: 2, py: 1.5 }}
    >
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
      >
        <Typography fontSize="0.78rem" color="text.secondary">
          Rows per page:
        </Typography>
        <Select
          size="small"
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
          sx={{ fontSize: '0.78rem', height: 30 }}
        >
          {[6, 10, 20, 50, 100].map((n) => (
            <MenuItem key={n} value={n} sx={{ fontSize: '0.8rem' }}>
              {n}
            </MenuItem>
          ))}
        </Select>
      </Stack>

      <Typography
        fontSize="0.78rem"
        color="text.secondary"
      >
        {
          isMobile
            ? `${start}-${end} of ${total}`
            : `Showing ${start}-${end} of ${total} Bookings`
        }
      </Typography>

      <Stack
        direction="row"
        spacing={0.4}
        alignItems="center"
      >
        <IconButton
          size="small"
          disabled={page === 0}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeftIcon fontSize="small" />
        </IconButton>
        {
        pages.map((p, i) =>
          p === '...' ? (
            <Typography
              key={`e${i}`}
              fontSize="0.78rem"
              color="text.secondary"
              sx={{ px: 0.5 }}
            >
              ...
            </Typography>
          ) : (
            <Box
              key={p}
              onClick={() => onPageChange(p)}
              sx={{
                width: 26,
                height: 26,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 1,
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                bgcolor: p === page ? 'primary.main' : 'transparent',
                color: p === page ? '#fff' : 'text.secondary',
              }}
            >
              {p + 1}
            </Box>
          )
        )
        }
        <IconButton
          size="small"
          disabled={page >= totalPages - 1}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRightIcon fontSize="small" />
        </IconButton>
      </Stack>
    </Stack>
  );
}
