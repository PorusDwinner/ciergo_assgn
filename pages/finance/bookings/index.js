import Head from 'next/head';
import { Box, Stack, Button, IconButton } from '@mui/material';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import { useRouter } from 'next/router';
import AppLayout from '../../../src/components/AppLayout';
import SummaryPills from '../../../src/components/SummaryPills';
import FiltersBar from '../../../src/components/FiltersBar';
import BookingsTable from '../../../src/components/BookingsTable';

export default function BookingsPage() {
  const router = useRouter();

  return (
    <AppLayout breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Finance', href: '/finance/bookings' }, { label: 'Bookings' }]}>
      <Head>
        <title>Bookings · Ciergo</title>
      </Head>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1.5}
        sx={{ mb: 2 }}
      >
        <SummaryPills />
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" size="small" sx={{ borderColor: 'divider', color: 'text.primary' }}>
            More Actions
          </Button>
          <Button
            variant="contained"
            size="small"
            startIcon={<CalendarMonthOutlinedIcon fontSize="small" />}
            onClick={() => router.push('/finance/bookings/calendar')}
          >
            Calendar
          </Button>
        </Stack>
      </Stack>

      <Box sx={{ mb: 2 }}>
        <FiltersBar />
      </Box>

      <BookingsTable />
    </AppLayout>
  );
}
