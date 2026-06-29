import { useState } from 'react';
import {
  Popover, Box, Typography, Checkbox, FormControlLabel, Button,
  IconButton, Stack, Select, MenuItem,
} from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { SERVICE_LIST } from '../data/dummyBookings';

const ALL_LABELS = SERVICE_LIST.map((s) => s.label);

export default function ServicesFilter({ value = [], onChange }) {

  const [anchorEl, setAnchorEl] = useState(null);
  const [draft, setDraft] = useState(value.length ? value : ALL_LABELS);

  const open = Boolean(anchorEl);
  const handleOpen = (e) => {
    setDraft(value.length ? value : ALL_LABELS);
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);

  const toggle = (label) => {
    setDraft((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]));
  };

  const selectAll = () => setDraft(ALL_LABELS);
  const deselectAll = () => setDraft([]);

  const apply = () => {
    onChange(draft.length === ALL_LABELS.length ? [] : draft);
    handleClose();
  };

  return (
    <>
      <Select
        value="__placeholder"
        onOpen={handleOpen}
        open={false}
        onClick={handleOpen}
        size="small"
        IconComponent={ExpandMoreIcon}
        sx={{ minWidth: 160, bgcolor: '#fff', fontSize: '0.8rem' }}
        renderValue={() => (value.length ? `${value.length} Selected` : 'All Bookings')}
      >
        <MenuItem value="__placeholder" sx={{ display: 'none' }} />
      </Select>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Box sx={{ width: 260, p: 2 }}>
          <Typography fontWeight={700} fontSize="0.85rem" mb={1}>
            Booking Type
          </Typography>
          <Stack spacing={0.2} sx={{ maxHeight: 260, overflow: 'auto' }}>
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={draft.length === ALL_LABELS.length}
                  indeterminate={draft.length > 0 && draft.length < ALL_LABELS.length}
                  onChange={() => (draft.length === ALL_LABELS.length ? deselectAll() : selectAll())}
                />
              }
              label={<Typography fontSize="0.8rem" fontWeight={600}>All Services</Typography>}
            />
            {
            SERVICE_LIST.map((s) => (
              <FormControlLabel
                key={s.label}
                sx={{ ml: 1.5 }}
                control={<Checkbox size="small" checked={draft.includes(s.label)} onChange={() => toggle(s.label)} />}
                label={<Typography fontSize="0.8rem">{s.label}</Typography>}
              />
            ))
            }
          </Stack>
          <Stack 
          direction="row" 
          justifyContent="flex-end" 
          spacing={1} 
          alignItems="center" 
          sx={{ mt: 1.5 }}
          >
            <IconButton 
            size="small" 
            onClick={() => setDraft(ALL_LABELS)}
            >
              <RestartAltIcon fontSize="small" />
            </IconButton>
            <Button 
            variant="contained" 
            size="small" onClick={apply}
            >
              Apply
            </Button>
          </Stack>
        </Box>
      </Popover>
    </>
  );
}
