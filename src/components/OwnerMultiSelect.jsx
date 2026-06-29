import { useState } from 'react';
import {
  Popover, Box, Typography, TextField, Checkbox, FormControlLabel,
  Chip, Button, IconButton, Stack, Divider,
} from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { OWNER_LIST } from '../data/dummyBookings';

export default function OwnerMultiSelect({ value = [], onChange }) {

  const [anchorEl, setAnchorEl] = useState(null);
  const [draft, setDraft] = useState(value);

  const open = Boolean(anchorEl);

  const handleOpen = (e) => {
    setDraft(value);
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => setAnchorEl(null);

  const toggle = (code) => {
    setDraft((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };

  const apply = () => {
    onChange(draft);
    handleClose();
  };

  const reset = () => setDraft([]);

  return (
    <>
      <Box
        onClick={handleOpen}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1.5,
          px: 1.5,
          py: 0.9,
          cursor: 'pointer',
          minWidth: 160,
          bgcolor: '#fff',
        }}
      >
        <Typography fontSize="0.78rem" color="text.secondary">
          {
            value.length ?
              `${value.length} Owner(s) Selected`
              : 'Search / Select Owners'
          }
        </Typography>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Box sx={{ width: 320, p: 2 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={1}
          >
            <Typography
              fontWeight={700}
              fontSize="0.85rem"
            >
              Select Booking Owners
            </Typography>
            <Typography
              fontSize="0.72rem"
              color="text.secondary"
            >
              {draft.length} Owner(s) Selected
            </Typography>
          </Stack>
          <TextField size="small" fullWidth placeholder="Search / Select Owners" sx={{ mb: 1.5 }} />
          <Stack
            spacing={0.3}
            sx={{
              maxHeight: 220,
              overflow: 'auto'
            }}
          >
            {
              OWNER_LIST.map((o) => (
                <FormControlLabel
                  key={o.code}
                  control={<Checkbox size="small" checked={draft.includes(o.code)} onChange={() => toggle(o.code)} />}
                  label={<Typography fontSize="0.8rem">{o.name}</Typography>}
                />
              ))
            }
          </Stack>
          {
            draft.length > 0 && (
              <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap sx={{ mt: 1 }}>
                {draft.map((code) => {
                  const o = OWNER_LIST.find((x) => x.code === code);
                  return (
                    <Chip
                      key={code}
                      size="small"
                      label={o?.name}
                      onDelete={() => toggle(code)}
                      sx={{ fontSize: '0.7rem' }}
                    />
                  );
                })}
              </Stack>
            )
          }
          <Divider sx={{ my: 1.5 }} />
          <Stack
            direction="row"
            justifyContent="flex-end"
            spacing={1}
            alignItems="center"
          >
            <IconButton size="small" onClick={reset}>
              <RestartAltIcon fontSize="small" />
            </IconButton>
            <Button variant="contained" size="small" onClick={apply}>
              Apply
            </Button>
          </Stack>
        </Box>
      </Popover>
    </>
  );
}
