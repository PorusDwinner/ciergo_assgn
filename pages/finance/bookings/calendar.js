import Head from 'next/head';
import { Box, Stack, IconButton } from '@mui/material';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import AppLayout from '../../../src/components/AppLayout';
import SummaryPills from '../../../src/components/SummaryPills';
import FiltersBar from '../../../src/components/FiltersBar';
import CalendarTimeline from '../../../src/components/CalendarTimeline';

export default function BookingCalendarPage() {
  return (
    <AppLayout
      breadcrumb={[
        { label: 'Home', href: '/' },
        { label: 'Finance', href: '/finance/bookings' },
        { label: 'Bookings', href: '/finance/bookings' },
        { label: 'Booking Calendar' },
      ]}
    >
      <Head>
        <title>Booking Calendar · Ciergo</title>
      </Head>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1.5}
        sx={{ mb: 2 }}
      >
        <SummaryPills />
        <IconButton sx={{ border: '1px solid', borderColor: 'divider' }}>
          <ContentCopyOutlinedIcon fontSize="small" />
        </IconButton>
      </Stack>

      <Box sx={{ mb: 2 }}>
        <FiltersBar />
      </Box>

      <CalendarTimeline />
    </AppLayout>
  );
}
