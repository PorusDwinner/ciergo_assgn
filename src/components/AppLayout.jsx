import { useState } from 'react';
import { Box } from '@mui/material';
import Sidebar, { EXPANDED_WIDTH, COLLAPSED_WIDTH } from './Sidebar';
import Topbar from './Topbar';

export default function AppLayout({ children, breadcrumb }) {

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  console.log(`collapsed : ${collapsed} ; mobileOpen : ${mobileOpen}`);

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        height: '100vh', 
        overflow: 'hidden', 
        bgcolor: 'background.default' 
      }}
    >
      <Box 
        sx={{ 
          display: { xs: 'none', md: 'block' }, 
          flexShrink: 0 
        }}
      >
        <Sidebar 
          collapsed={collapsed} 
          onToggle={() => setCollapsed((c) => !c)} 
          forceMode="desktop" 
        />
      </Box>
      <Sidebar
        collapsed={false}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        forceMode="mobile"
      />

      <Box 
        sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          minWidth: 0 
        }}
      >
        <Topbar 
          breadcrumb={breadcrumb} 
          onMobileMenu={() => setMobileOpen(true)} 
        />
        <Box 
          sx={{ 
            flex: 1, 
            overflow: 'auto', 
            p: { xs: 1.5, md: 2.5 } 
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
