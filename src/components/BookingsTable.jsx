import { useMemo, useState } from 'react';
import {
  Box, Table, TableHead, TableBody, TableRow, TableCell, Checkbox, Tabs, Tab,
  Select, MenuItem, Chip, Switch, FormControlLabel, Typography, Stack, Button,
  IconButton, Card, CardContent, Divider, useMediaQuery, useTheme,
} from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useDispatch, useSelector } from 'react-redux';
import {
  setActiveTab, setApprovalFilter, setPage, setRowsPerPage, toggleSelect, selectAll,
  clearSelection, approveBooking, rejectBooking, resendForApproval, deleteBooking,
  restoreBooking, duplicateBooking, setShowIncomplete,
} from '../store/bookingsSlice';
import { ServiceCell, StatusChip, OwnerAvatars, VoucherCell, TasksCell } from './BookingCells';
import RowActionsMenu from './RowActionsMenu';
import ConfirmDialog from './ConfirmDialog';
import BookingsPagination from './BookingsPagination';

export default function BookingsTable() {

  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const {
    bookings, deletedBookings, activeTab, approvalFilter, page, rowsPerPage,
    selectedIds, filters, showIncomplete,
  } = useSelector((s) => s.bookings);

  

  const [confirmAction, setConfirmAction] = useState(null); 

  const sourceList = activeTab === 'deleted' ? deletedBookings : bookings;

  const filtered = useMemo(() => {
    let list = sourceList;

    if (activeTab === 'bookings') {
      list = list.filter((b) => b.bookingStatus === 'approved');
    } else if (activeTab === 'waiting') {
      if (approvalFilter === 'Pending') list = list.filter((b) => b.bookingStatus === 'pending');
      else if (approvalFilter === 'Approved') list = list.filter((b) => b.bookingStatus === 'approved');
      else if (approvalFilter === 'Rejected') list = list.filter((b) => b.bookingStatus === 'rejected');
      else list = list.filter((b) => ['pending', 'approved', 'rejected'].includes(b.bookingStatus));
    }

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (b) => b.id.toLowerCase().includes(q) || b.leadPax.toLowerCase().includes(q) || String(b.amount).includes(q)
      );
    }
    if (filters.services?.length) {
      list = list.filter((b) => filters.services.includes(b.service));
    }
    if (filters.owners?.length) {
      list = list.filter((b) => b.owners.some((o) => filters.owners.includes(o.code)));
    }
    return list;
  }, [sourceList, activeTab, approvalFilter, filters]);

  const total = filtered.length;
  const paged = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const allChecked = paged.length > 0 && paged.every((b) => selectedIds.includes(b.id));

  const handleTabChange = (_, val) => dispatch(setActiveTab(val));

  const handleSelectAllToggle = () => {
    if (allChecked) {
      dispatch(clearSelection());
    } else {
      dispatch(selectAll(paged.map((b) => b.id)));
    }
  };

  const runConfirmed = () => {
    if (!confirmAction) return;
    const { type, id } = confirmAction;
    if (type === 'approve') dispatch(approveBooking(id));
    if (type === 'reject') dispatch(rejectBooking(id));
    if (type === 'resend') dispatch(resendForApproval(id));
    setConfirmAction(null);
  };

  const columns = useMemo(() => {
    const base = ['Booking ID', 'Lead Pax', 'Travel Date', 'Service', 'Payment Status', 'Amount', 'Owner'];
    if (activeTab === 'deleted') return [...base, 'Actions'];
    if (activeTab === 'waiting' && approvalFilter === 'Rejected') return [...base, 'Actions'];
    return [...base, 'Voucher', 'Tasks', 'Actions'];
  }, [activeTab, approvalFilter]);

  const confirmMeta = {
    approve: { message: `Are you sure you want to approve this booking with ID '${confirmAction?.id}'?`, label: 'Yes, Approve', color: 'success' },
    reject: { message: `Are you sure you want to reject this booking with ID '${confirmAction?.id}'?`, label: 'Yes, Reject', color: 'error' },
    resend: { message: `Are you sure you want to send booking with ID '${confirmAction?.id}' for approval?`, label: 'Yes, Send for Approval', color: 'primary' },
  };

  console.log(`bookings ${bookings}; deletedBooking: ${deletedBookings}; showIncomplete ${showIncomplete}`);

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
      {/* Tabs header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        sx={{ px: 2, pt: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{ minHeight: 40, '& .MuiTab-root': { minHeight: 40, textTransform: 'none', fontWeight: 600, fontSize: '0.82rem' } }}
          >
            <Tab label="Bookings" value="bookings" />
            <Tab label="Deleted" value="deleted" />
            <Tab label="Waiting for Approval" value="waiting" />
          </Tabs>
          {activeTab === 'waiting' && (
            <Select
              size="small"
              value={approvalFilter}
              onChange={(e) => dispatch(setApprovalFilter(e.target.value))}
              sx={{ fontSize: '0.78rem', height: 32 }}
            >
              {['All', 'Pending', 'Approved', 'Rejected'].map((o) => (
                <MenuItem key={o} value={o} sx={{ fontSize: '0.8rem' }}>{o}</MenuItem>
              ))}
            </Select>
          )}
        </Stack>

        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ py: 1 }}>
          {selectedIds.length > 0 ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <Button size="small" onClick={() => dispatch(clearSelection())}>Cancel</Button>
              <Button size="small" onClick={handleSelectAllToggle}>
                {allChecked ? 'Deselect all' : 'Select all'}
              </Button>
              <IconButton size="small"><MoreHorizIcon fontSize="small" /></IconButton>
              <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
                <DownloadOutlinedIcon fontSize="small" />
              </IconButton>
            </Stack>
          ) : (
            <FormControlLabel
              control={<Switch size="small" checked={showIncomplete} onChange={(e) => dispatch(setShowIncomplete(e.target.checked))} />}
              label={<Typography fontSize="0.78rem" color="text.secondary">Show Incomplete Bookings</Typography>}
            />
          )}
          <Chip label={`Total ${sourceList.length}`} size="small" sx={{ bgcolor: '#FEF3C7', color: '#B45309', fontWeight: 700 }} />
        </Stack>
      </Stack>

      {/* Desktop table */}
      {!isMobile && (
        <Box sx={{ overflowX: 'auto' }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox size="small" checked={allChecked} onChange={handleSelectAllToggle} />
                </TableCell>
                {columns.map((c) => (
                  <TableCell key={c}>{c}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paged.map((b) => (
                <TableRow key={b.id} hover selected={selectedIds.includes(b.id)}>
                  <TableCell padding="checkbox">
                    <Checkbox size="small" checked={selectedIds.includes(b.id)} onChange={() => dispatch(toggleSelect(b.id))} />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'primary.main' }}>{b.id}</TableCell>
                  <TableCell>{b.leadPax}</TableCell>
                  <TableCell>{b.travelDate}</TableCell>
                  <TableCell><ServiceCell service={b.service} tag={b.serviceTag} /></TableCell>
                  <TableCell><StatusChip status={b.paymentStatus} /></TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>₹ {b.amount.toLocaleString('en-IN')}</TableCell>
                  <TableCell><OwnerAvatars owners={b.owners} /></TableCell>
                  {activeTab !== 'deleted' && !(activeTab === 'waiting' && approvalFilter === 'Rejected') && (
                    <>
                      <TableCell><VoucherCell has={b.hasVoucher} /></TableCell>
                      <TableCell><TasksCell has={b.hasTasks} /></TableCell>
                    </>
                  )}
                  <TableCell align="right">
                    <RowActionsMenu
                      booking={b}
                      onEdit={() => {}}
                      onLink={() => {}}
                      onDelete={(id) => dispatch(deleteBooking(id))}
                      onDuplicate={(id) => dispatch(duplicateBooking(id))}
                      onRestore={(id) => dispatch(restoreBooking(id))}
                      onResend={(id) => setConfirmAction({ type: 'resend', id })}
                      onPaymentRecord={() => {}}
                      onApprove={(id) => setConfirmAction({ type: 'approve', id })}
                      onReject={(id) => setConfirmAction({ type: 'reject', id })}
                    />
                  </TableCell>
                </TableRow>
              ))}
              {paged.length === 0 && (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 5 }}>
                    <Typography color="text.secondary">No bookings found.</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>
      )}

      {/* Mobile card list */}
      {isMobile && (
        <Stack spacing={1.2} sx={{ p: 1.5 }}>
          {paged.map((b) => (
            <Card key={b.id} variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Checkbox size="small" checked={selectedIds.includes(b.id)} onChange={() => dispatch(toggleSelect(b.id))} sx={{ p: 0 }} />
                    <Typography fontWeight={700} color="primary.main" fontSize="0.85rem">{b.id}</Typography>
                  </Stack>
                  <RowActionsMenu
                    booking={b}
                    onDelete={(id) => dispatch(deleteBooking(id))}
                    onDuplicate={(id) => dispatch(duplicateBooking(id))}
                    onRestore={(id) => dispatch(restoreBooking(id))}
                    onResend={(id) => setConfirmAction({ type: 'resend', id })}
                    onApprove={(id) => setConfirmAction({ type: 'approve', id })}
                    onReject={(id) => setConfirmAction({ type: 'reject', id })}
                  />
                </Stack>
                <Divider sx={{ my: 1 }} />
                <Stack spacing={0.7}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography fontSize="0.75rem" color="text.secondary">Lead Pax</Typography>
                    <Typography fontSize="0.8rem">{b.leadPax}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography fontSize="0.75rem" color="text.secondary">Travel Date</Typography>
                    <Typography fontSize="0.8rem">{b.travelDate}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography fontSize="0.75rem" color="text.secondary">Service</Typography>
                    <ServiceCell service={b.service} tag={b.serviceTag} />
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography fontSize="0.75rem" color="text.secondary">Payment</Typography>
                    <StatusChip status={b.paymentStatus} />
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography fontSize="0.75rem" color="text.secondary">Amount</Typography>
                    <Typography fontWeight={700} fontSize="0.8rem">₹ {b.amount.toLocaleString('en-IN')}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography fontSize="0.75rem" color="text.secondary">Owner</Typography>
                    <OwnerAvatars owners={b.owners} />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
          {paged.length === 0 && (
            <Typography color="text.secondary" align="center" sx={{ py: 4 }}>No bookings found.</Typography>
          )}
        </Stack>
      )}

      <Divider />
      <BookingsPagination
        total={total}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(p) => dispatch(setPage(p))}
        onRowsPerPageChange={(n) => dispatch(setRowsPerPage(n))}
      />

      <ConfirmDialog
        open={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        onConfirm={runConfirmed}
        message={confirmAction ? confirmMeta[confirmAction.type].message : ''}
        confirmLabel={confirmAction ? confirmMeta[confirmAction.type].label : ''}
        confirmColor={confirmAction ? confirmMeta[confirmAction.type].color : 'primary'}
      />
    </Box>
  );
}
