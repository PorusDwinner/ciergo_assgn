import { useState } from 'react';
import { IconButton, Menu, MenuItem, ListItemIcon, ListItemText, Stack } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import RestoreOutlinedIcon from '@mui/icons-material/RestoreOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export default function RowActionsMenu({
  booking,
  onEdit,
  onDelete,
  onLink,
  onDuplicate,
  onRestore,
  onResend,
  onPaymentRecord,
  onApprove,
  onReject,
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const close = () => setAnchorEl(null);
  const status = booking.bookingStatus;

  const item = (icon, label, handler, color) => (
    <MenuItem
      onClick={() => {
        close();
        handler?.(booking.id);
      }}
    >
      <ListItemIcon sx={{ color }}>{icon}</ListItemIcon>
      <ListItemText
        primaryTypographyProps={{ fontSize: '0.82rem', color }}
      >
        {label}
      </ListItemText>
    </MenuItem>
  );

  return (
    <Stack direction="row" spacing={0.3} alignItems="center" justifyContent="flex-end">
      {
        status === 'approved' && onPaymentRecord && (
          <IconButton
            size="small"
            onClick={() => onPaymentRecord(booking.id)}
            title="Record Payment"
          >
            <PaymentsOutlinedIcon
              fontSize="small"
              sx={{ color: 'primary.main' }}
            />
          </IconButton>
        )
      }
      {status === 'pending' && (
        <>
          <IconButton
            size="small"
            onClick={() => onApprove(booking.id)}
            sx={{ color: 'success.main' }}
            title="Approve"
          >
            <CheckIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onReject(booking.id)}
            sx={{ color: 'error.main' }}
            title="Reject"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </>
      )}
      <IconButton
        size="small"
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        <MoreHorizIcon fontSize="small" />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={close}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
      >
        {
          status === 'deleted' && [
            item(<RestoreOutlinedIcon fontSize="small" />, 'Restore', onRestore, 'text.primary'),
            item(<ContentCopyOutlinedIcon fontSize="small" />, 'Duplicate', onDuplicate, 'text.primary'),
          ]
        }
        {
          status === 'rejected' && [
            item(<SendOutlinedIcon fontSize="small" />, 'Send for Approval', onResend, 'primary.main'),
            item(<DeleteOutlineIcon fontSize="small" />, 'Delete', onDelete, 'error.main'),
            item(<ContentCopyOutlinedIcon fontSize="small" />, 'Duplicate', onDuplicate, 'text.primary'),
          ]
        }
        {
          status === 'pending' && [
            item(<EditOutlinedIcon fontSize="small" />, 'Edit', onEdit, 'primary.main'),
            item(<DeleteOutlineIcon fontSize="small" />, 'Delete', onDelete, 'error.main'),
            item(<ContentCopyOutlinedIcon fontSize="small" />, 'Duplicate', onDuplicate, 'text.primary'),
          ]
        }
        {
          status === 'approved' && [
            item(<EditOutlinedIcon fontSize="small" />, 'Edit', onEdit, 'primary.main'),
            item(<DeleteOutlineIcon fontSize="small" />, 'Delete', onDelete, 'error.main'),
            item(<LinkOutlinedIcon fontSize="small" />, 'Link', onLink, 'text.primary'),
            item(<ContentCopyOutlinedIcon fontSize="small" />, 'Duplicate', onDuplicate, 'text.primary'),
          ]
        }
      </Menu>
    </Stack>
  );
}
