import { Box, TextField, InputAdornment, IconButton, Stack, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, resetFilters } from '../store/bookingsSlice';
import OwnerMultiSelect from './OwnerMultiSelect';
import ServicesFilter from './ServicesFilter';

function DateRangeField({ label, startKey, endKey }) {

  const dispatch = useDispatch();
  const filters = useSelector((s) => s.bookings.filters);

  console.log('===> filters : ', filters);

  return (
    <Box>
      <Typography
        fontSize="0.72rem"
        color="text.secondary"
        mb={0.4}
      >
        {label}
      </Typography>
      <Stack
        direction="row"
        spacing={0.5}
        alignItems="center"

      >
        <TextField
          size="small"
          type="date"
          value={filters[startKey] || ''}
          onChange={(e) => dispatch(setFilters({ [startKey]: e.target.value }))}
          sx={{ bgcolor: '#fff', width: 130 }}
        />
        <Typography color="text.secondary">→</Typography>
        <TextField
          size="small"
          type="date"
          value={filters[endKey] || ''}
          onChange={(e) => dispatch(setFilters({ [endKey]: e.target.value }))}
          sx={{ bgcolor: '#fff', width: 130 }}
        />
      </Stack>
    </Box>
  );
}

export default function FiltersBar() {
  const dispatch = useDispatch();
  const filters = useSelector((s) => s.bookings.filters);

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 2,
        alignItems: 'flex-end',
        bgcolor: 'background.paper',
        p: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <DateRangeField
        label="Booking Date"
        startKey="bookingDateStart"
        endKey="bookingDateEnd"
      />
      <DateRangeField
        label="Travel Date"
        startKey="travelDateStart"
        endKey="travelDateEnd"
      />

      <Box>
        <Typography fontSize="0.72rem" color="text.secondary" mb={0.4}>
          Booking Owner
        </Typography>
        <OwnerMultiSelect
          value={filters.owners}
          onChange={(owners) => dispatch(setFilters({ owners }))}
        />
      </Box>

      <Box>
        <Typography fontSize="0.72rem" color="text.secondary" mb={0.4}>
          Booking Type
        </Typography>
        <ServicesFilter
          value={filters.services}
          onChange={(services) => dispatch(setFilters({ services }))}
        />
      </Box>

      <Box sx={{ flex: 1, minWidth: 200 }}>
        <Typography fontSize="0.72rem" color="text.secondary" mb={0.4} sx={{ visibility: 'hidden' }}>
          Search
        </Typography>
        <TextField
          size="small"
          fullWidth
          placeholder="Search by ID / Lead Pax / Amount"
          value={filters.search}
          onChange={(e) => dispatch(setFilters({ search: e.target.value }))}
          sx={{ bgcolor: '#fff' }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <IconButton
        onClick={() => dispatch(resetFilters())}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          mb: 0.2
        }}
      >
        <RestartAltIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
