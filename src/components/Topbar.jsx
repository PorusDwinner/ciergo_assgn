import { Box, Typography, InputBase, IconButton, Avatar, Chip, useMediaQuery, useTheme } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import Link from 'next/link';

export default function Topbar({ breadcrumb = [], onMobileMenu }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: { xs: 1.5, md: 3 },
        py: 1.5,
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        gap: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
        {
          isMobile && (
            <IconButton size="small" onClick={onMobileMenu}>
              <MenuIcon fontSize="small" />
            </IconButton>
          )
        }
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            flexWrap: 'nowrap',
            overflow: 'hidden'
          }}
        >
          {
            breadcrumb.map((crumb, i) => (
              <Box
                key={crumb.label}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  whiteSpace: 'nowrap'
                }}
              >
                {i > 0 && <Typography color="text.secondary">/</Typography>}
                {
                  crumb.href ? (
                    <Link href={crumb.href} style={{ textDecoration: 'none' }}>
                      <Typography
                        color={i === breadcrumb.length - 1 ? 'primary' : 'text.secondary'}
                        fontWeight={i === breadcrumb.length - 1 ? 700 : 500}
                        fontSize="0.85rem"
                      >
                        {crumb.label}
                      </Typography>
                    </Link>
                  ) : (
                    <Typography
                      color={i === breadcrumb.length - 1 ? 'primary' : 'text.secondary'}
                      fontWeight={i === breadcrumb.length - 1 ? 700 : 500}
                      fontSize="0.85rem"
                    >
                      {crumb.label}
                    </Typography>
                  )
                }
              </Box>
            ))
          }
        </Box>
      </Box>

      {
        !isMobile && (
          <Box
            sx={{
              flex: 1,
              maxWidth: 420,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              bgcolor: '#F5F6FA',
              borderRadius: 2,
              px: 1.5,
              py: 0.7,
            }}
          >
            <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
            <InputBase placeholder="Search or type a command..." fullWidth sx={{ fontSize: '0.82rem' }} />
            <Chip label="⌘ K" size="small" sx={{ bgcolor: '#fff', fontSize: '0.65rem', height: 20 }} />
          </Box>
        )
      }

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0 }}>
        <IconButton size="small">
          <NotificationsNoneOutlinedIcon fontSize="small" />
        </IconButton>
        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.8rem' }}>AS</Avatar>
        {
          !isMobile && (
            <Box>
              <Typography fontSize="0.8rem" fontWeight={700} lineHeight={1.2}>
                Amit Saini
              </Typography>
              <Typography fontSize="0.7rem" color="text.secondary" lineHeight={1.2}>
                Sales Lead
              </Typography>
            </Box>
          )
        }
      </Box>
    </Box>
  );
}
