import { useMemo, useState } from 'react';
import { Box, Stack, Typography, IconButton, Chip, Card } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import FilterListIcon from '@mui/icons-material/FilterList';
import { useSelector } from 'react-redux';

const HOURS = Array.from({ length: 10 }, (_, i) => 9 + i);
const DAY_LABELS = ['Wed, 05 Mar', 'Thu, 06 Mar', 'Fri, 07 Mar', 'Sat, 08 Mar', 'Sun, 09 Mar'];

function seeded(i) {
  return ((i * 9301 + 49297) % 233280) / 233280;
}

export default function CalendarTimeline() {

  const bookings = useSelector((s) => s.bookings.bookings.filter((b) => b.bookingStatus === 'approved'));
  const [weekOffset, setWeekOffset] = useState(0);

  const events = useMemo(() => {
    return bookings.slice(0, 24).map((b, i) => {
      const dayIdx = Math.floor(seeded(i) * 5);
      const hour = HOURS[Math.floor(seeded(i + 50) * HOURS.length)];
      return { ...b, dayIdx, hour };
    });
  }, [bookings]);

  const completed = events.filter((e) => e.paymentStatus === 'Paid').length;
  const onTrip = Math.min(3, events.length);
  const upcoming = 0;
  const cancelled = bookings.filter((b) => b.bookingStatus === 'rejected').length;

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden'
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          px: 2,
          py: 1.5,
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}
        flexWrap="wrap"
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
        >
          <Typography
            fontWeight={700}
            fontSize="0.9rem"
          >
            Bookings Timeline
          </Typography>
        </Stack>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
        >
          <IconButton
            size="small"
            onClick={() => setWeekOffset((w) => w - 1)}
          >
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <Typography
            fontSize="0.8rem"
            fontWeight={600}
          >
            05 Mar '25 - 14 Mar '25
          </Typography>
          <IconButton
            size="small"
            onClick={() => setWeekOffset((w) => w + 1)}
          >
            <ChevronRightIcon fontSize="small" />
          </IconButton>
          <Chip
            label={`Total ${events.length}`}
            size="small"
            sx={{
              bgcolor: '#FEF3C7',
              color: '#B45309',
              fontWeight: 700
            }}
          />
        </Stack>
        <Stack direction="row" spacing={2}>
          <LegendDot color="#16A34A" label={`Completed ${completed}`} />
          <LegendDot color="#2563EB" label={`On Trip ${onTrip}`} />
          <LegendDot color="#D97706" label={`Upcoming ${upcoming}`} />
          <LegendDot color="#DC2626" label={`Cancelled ${cancelled}`} />
        </Stack>
        <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
          <FilterListIcon fontSize="small" />
        </IconButton>
      </Stack>

      <Box sx={{ display: 'flex', overflowX: 'auto' }}>
        <Box sx={{ width: 56, flexShrink: 0, borderRight: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ height: 40 }} />
          {
            HOURS.map((h) => (
              <Box
                key={h}
                sx={{
                  height: 64,
                  borderTop: '1px solid #F1F1F4',
                  px: 1
                }}
              >
                <Typography
                  fontSize="0.65rem"
                  color="text.secondary"
                >
                  {`${String(h).padStart(2, '0')}:00`}
                </Typography>
              </Box>
            ))
          }
        </Box>

        {
          DAY_LABELS.map((label, dayIdx) => {
            const dayEvents = events.filter((e) => e.dayIdx === dayIdx);
            return (
              <Box
                key={label}
                sx={{
                  minWidth: 200,
                  flex: 1,
                  borderRight: '1px solid', borderColor: 'divider',
                  position: 'relative'
                }}
              >
                <Stack
                  sx={{
                    height: 40,
                    px: 1.5,
                    justifyContent: 'center'
                  }}
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography
                    fontSize="0.75rem"
                    fontWeight={700}
                  >
                    {label}
                  </Typography>
                  <Typography
                    fontSize="0.65rem"
                    color="text.secondary"
                  >
                    {dayEvents.length} events
                  </Typography>
                </Stack>
                <Box sx={{ position: 'relative' }}>
                  {
                    HOURS.map((h) => (
                      <Box key={h} sx={{ height: 64, borderTop: '1px solid #F1F1F4' }} />
                    ))
                  }
                  {
                    dayEvents.map((e) => {
                      const top = (e.hour - HOURS[0]) * 64 + 4;
                      return (
                        <Card
                          key={e.id}
                          variant="outlined"
                          sx={{
                            position: 'absolute',
                            top,
                            left: 6,
                            right: 6,
                            p: 0.8,
                            borderRadius: 1.5,
                            borderLeft: '3px solid #16A34A',
                            bgcolor: '#fff',
                          }}
                        >
                          <Typography
                            fontSize="0.68rem"
                            fontWeight={700}
                            color="primary.main"
                          >
                            {e.id}
                          </Typography>

                          <Typography
                            fontSize="0.65rem"
                            color="text.secondary"
                          >
                            {e.service}
                          </Typography>

                          <Typography
                            fontSize="0.6rem"
                            color="text.secondary"
                          >
                            {`${String(e.hour).padStart(2, '0')}:00`}
                          </Typography>
                        </Card>
                      );
                    })

                  }
                </Box>
              </Box>
            );
          })}
      </Box>
    </Box>
  );
}

function LegendDot({ color, label }) {
  return (
    <Stack
      direction="row"
      spacing={0.5}
      alignItems="center"
    >
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          bgcolor: color
        }}
      />
      <Typography
        fontSize="0.72rem"
        color="text.secondary"
      >
        {label}
      </Typography>
    </Stack>
  );
}
