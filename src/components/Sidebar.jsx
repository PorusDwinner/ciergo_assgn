import { useState } from 'react';
import {
  Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText,
  Typography, IconButton, Collapse, useMediaQuery, useTheme,
} from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import PointOfSaleOutlinedIcon from '@mui/icons-material/PointOfSaleOutlined';
import SettingsSuggestOutlinedIcon from '@mui/icons-material/SettingsSuggestOutlined';
import BookOnlineOutlinedIcon from '@mui/icons-material/BookOnlineOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import MenuIcon from '@mui/icons-material/Menu';
import { useRouter } from 'next/router';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: DashboardOutlinedIcon, href: '/dashboard' },
  { label: 'Sales', icon: PointOfSaleOutlinedIcon, href: '/sales' },
  { label: 'Operations', icon: SettingsSuggestOutlinedIcon, href: '/operations' },
  { label: 'Bookings', icon: BookOnlineOutlinedIcon, href: '/bookings' },
  { label: 'Approvals', icon: FactCheckOutlinedIcon, href: '/approvals' },
  { label: 'Content', icon: DescriptionOutlinedIcon, href: '/content' },
  { label: 'Finance', icon: AccountBalanceWalletOutlinedIcon, href: '/finance/bookings' },
  { label: 'Directory', icon: PeopleAltOutlinedIcon, href: '/directory' },
  { label: 'Reports', icon: BarChartOutlinedIcon, href: '/reports' },
];

const EXPANDED_WIDTH = 208;
const COLLAPSED_WIDTH = 68;

export default function Sidebar({ 
  collapsed, 
  onToggle, 
  mobileOpen, 
  onMobileClose, 
  forceMode 
}) {

  const theme = useTheme();
  const mediaIsMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isMobile = forceMode ? forceMode === 'mobile' : mediaIsMobile;
  const router = useRouter();
  const width = collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  const content = (
    <Box
      sx={{
        width,
        height: '100%',
        bgcolor: '#1B1330',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.2s ease',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          px: collapsed ? 0 : 2,
          py: 2.2,
        }}
      >
        {
          !collapsed && (
            <Typography sx={{ fontWeight: 800, fontSize: '1.15rem', color: '#B794F4', letterSpacing: 0.2 }}>
              ciergo
            </Typography>
          )
        }
        {
          !isMobile && (
            <IconButton size="small" onClick={onToggle} sx={{ color: '#B794F4' }}>
              {collapsed ? <MenuIcon fontSize="small" /> : <MenuOpenIcon fontSize="small" />}
            </IconButton>
          )
        }
      </Box>

      <List sx={{ px: collapsed ? 0.5 : 1, flex: 1 }}>
        {
          NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = router.pathname.startsWith(item.href);
            return (
              <ListItemButton
                key={item.label}
                onClick={() => router.push(item.href)}
                sx={{
                  borderRadius: 1.5,
                  mb: 0.4,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  px: collapsed ? 1 : 1.5,
                  color: active ? '#fff' : '#B7ADCB',
                  bgcolor: active ? 'rgba(139,92,246,0.25)' : 'transparent',
                  '&:hover': { bgcolor: 'rgba(139,92,246,0.15)' },
                }}
              >
                <ListItemIcon sx={{ minWidth: collapsed ? 0 : 36, color: 'inherit' }}>
                  <Icon fontSize="small" />
                </ListItemIcon>
                {
                  !collapsed && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ fontSize: '0.83rem', fontWeight: active ? 700 : 500 }}
                    />
                  )
                }
              </ListItemButton>
            );
          })}
      </List>

      <Box sx={{ px: collapsed ? 0.5 : 1, pb: 2 }}>
        <ListItemButton
          sx={{
            borderRadius: 1.5,
            justifyContent: collapsed ? 'center' : 'flex-start',
            px: collapsed ? 1 : 1.5,
            color: '#B7ADCB',
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: collapsed ? 0 : 36,
              color: 'inherit'
            }}
          >
            <SettingsOutlinedIcon fontSize="small" />
          </ListItemIcon>
          {
            !collapsed &&
            <ListItemText
              primary="Settings"
              primaryTypographyProps={{ fontSize: '0.83rem' }}
            />
          }
        </ListItemButton>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
      >
        {content}
      </Drawer>
    );
  }

  return content;
}

export { EXPANDED_WIDTH, COLLAPSED_WIDTH };
