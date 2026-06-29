import { Box, Chip, Stack } from '@mui/material';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import CallReceivedIcon from '@mui/icons-material/CallReceived';
import CallMadeIcon from '@mui/icons-material/CallMade';
import { useSelector } from 'react-redux';

function formatINR(amount) {
  return `₹ ${Math.abs(amount).toLocaleString('en-IN')}`;
}

export default function SummaryPills() {

  const bookings = useSelector((s) => s.bookings.bookings);

  const approved = bookings.filter((b) => b.bookingStatus === 'approved');
  const youGive = approved
    .filter((b) => b.paymentStatus === 'Pending')
    .reduce((sum, b) => sum + b.amount * 0.4, 0);

  const youGet = approved
    .filter((b) => b.paymentStatus === 'Partially Paid' || b.paymentStatus === 'Pending')
    .reduce((sum, b) => sum + b.amount * 0.55, 0);

  const net = youGet - youGive;

  console.log('===> youGive : ', youGive);
  console.log('===> net : ', net);

  return (
    <Stack 
    direction="row" 
    spacing={1.2} 
    flexWrap="wrap" 
    useFlexGap
    >
      <Chip
        icon={<CalculateOutlinedIcon sx={{ fontSize: 16 }} />}
        label={
          <span>
            Net:{' '}
            <Box component="span" sx={{ color: net >= 0 ? 'success.main' : 'error.main', fontWeight: 700 }}>
              {net >= 0 ? formatINR(net) : `-${formatINR(net)}`}
            </Box>
          </span>
        }
        variant="outlined"
        sx={{ bgcolor: '#fff', height: 32, px: 0.5 }}
      />
      <Chip
        icon={<CallMadeIcon sx={{ fontSize: 15, color: 'error.main !important' }} />}
        label={
          <span>
            You Give: <Box component="span" sx={{ color: 'error.main', fontWeight: 700 }}>{formatINR(youGive)}</Box>
          </span>
        }
        variant="outlined"
        sx={{ bgcolor: '#fff', height: 32, px: 0.5 }}
      />
      <Chip
        icon={<CallReceivedIcon sx={{ fontSize: 15, color: 'success.main !important' }} />}
        label={
          <span>
            You Get: <Box component="span" sx={{ color: 'success.main', fontWeight: 700 }}>{formatINR(youGet)}</Box>
          </span>
        }
        variant="outlined"
        sx={{ bgcolor: '#fff', height: 32, px: 0.5 }}
      />
    </Stack>
  );
}
