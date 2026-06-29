import { Box, Chip, Stack, Avatar, AvatarGroup, Tooltip, Typography, Badge } from '@mui/material';
import FlightIcon from '@mui/icons-material/FlightOutlined';
import HotelIcon from '@mui/icons-material/HotelOutlined';
import ExploreIcon from '@mui/icons-material/ExploreOutlined';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCarOutlined';
import HikingIcon from '@mui/icons-material/HikingOutlined';
import BadgeIcon from '@mui/icons-material/BadgeOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import ChecklistOutlinedIcon from '@mui/icons-material/ChecklistOutlined';
import AddIcon from '@mui/icons-material/Add';

const SERVICE_ICON_MAP = {
  Flight: FlightIcon,
  Accomodation: HotelIcon,
  UAE: ExploreIcon,
  Transportation: DirectionsCarIcon,
  Activity: HikingIcon,
  Visa: BadgeIcon,
};

const STATUS_STYLES = {
  Paid: { bg: '#DCFCE7', color: '#15803D' },
  'Partially Paid': { bg: '#FEF3C7', color: '#B45309' },
  Pending: { bg: '#FEF3C7', color: '#B45309' },
};

export function ServiceCell({ service, tag }) {

  const Icon = SERVICE_ICON_MAP[service] || FlightIcon;

  return (
    <Stack spacing={0.3}>
      <Stack
        direction="row"
        spacing={0.6}
        alignItems="center"
      >
        <Icon sx={{ fontSize: 16, color: 'text.secondary' }} />
        <Typography fontSize="0.8rem">{service}</Typography>
      </Stack>
      {
        tag && (
          <Chip
            label={tag}
            size="small"
            sx={{ bgcolor: '#F3E8FF', color: '#7C3AED', height: 18, fontSize: '0.62rem', width: 'fit-content' }}
          />
        )
      }
    </Stack>
  );
}

export function StatusChip({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending;
  return (
    <Chip
      label={status}
      size="small"
      sx={{ bgcolor: style.bg, color: style.color, fontWeight: 700, fontSize: '0.72rem' }}
    />
  );
}

export function OwnerAvatars({ owners = [] }) {

  console.log('===> owners : ', owners);

  if (!owners.length) return <Typography color="text.secondary">--</Typography>;

  return (
    <AvatarGroup
      max={4}
      sx={{
        '& .MuiAvatar-root': {
          width: 26,
          height: 26,
          fontSize: '0.6rem',
          border: '2px solid #fff'
        }
      }}
    >
      {
        owners.map((o) => (
          <Tooltip title={o.name} key={o.code}>
            <Avatar sx={{ bgcolor: o.color }}>{o.code}</Avatar>
          </Tooltip>
        ))
      }
    </AvatarGroup>
  );
}

export function VoucherCell({ has }) {
  if (!has) return <Typography color="text.secondary">--</Typography>;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, cursor: 'pointer', color: 'primary.main' }}>
      <DescriptionOutlinedIcon fontSize="small" />
    </Box>
  );
}

export function TasksCell({ has }) {
  if (!has) {
    return (
      <Box
        sx={{
          width: 22,
          height: 22,
          border: '1px dashed',
          borderColor: 'divider',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'text.secondary',
          cursor: 'pointer',
        }}
      >
        <AddIcon sx={{ fontSize: 14 }} />
      </Box>
    );
  }
  return (
    <Badge
      badgeContent={1}
      color="primary"
      sx={{
        '& .MuiBadge-badge': {
          fontSize: '0.55rem',
          height: 14,
          minWidth: 14
        }
      }}
    >
      <ChecklistOutlinedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
    </Badge>
  );
}
