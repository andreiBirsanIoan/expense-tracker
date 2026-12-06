import { useState } from 'react'
import {
  AppBar, Box, Drawer, IconButton, List, ListItemButton,
  ListItemIcon, ListItemText, Toolbar, Typography,
} from '@mui/material'
import { Dashboard, Receipt, Menu } from '@mui/icons-material'
import { NavLink } from 'react-router-dom'
const drawerWidth = 240
const destinations=[
    {label:'Dashboard',icon:<Dashboard />,path:"/"},
    {label:'Transactions',icon:<Receipt />,path:"/transactions"}
]

function AppLayout({children}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const drawer = (
    <>
      <Toolbar />
      <List>
        {destinations.map(({ label, icon, path }) => (
          <ListItemButton key={label} component={NavLink} to={path} end={path==="/"} onClick={()=>setMobileOpen(false)}
              sx={{
            "&.active": { bgcolor: "action.selected" },
            "&.active .MuiListItemText-primary": { fontWeight: 600 },
          }}>
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </>
  )
   return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <Menu />
          </IconButton>
          <Typography variant="h6" component="span">Expense tracker</Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" aria-label="Main navigation" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0}}}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { width: drawerWidth } }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { width: drawerWidth } }}
        >
          {drawer}
        </Drawer>
        </Box>

        <Box
            component="main"
            sx={{ flexGrow: 1,minwidth:0, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
        >
            <Toolbar />
            {children}
        </Box>
        </Box>
  )
}
export default AppLayout;