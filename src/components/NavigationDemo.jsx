import {
  Stack,
  BottomNavigation,
  BottomNavigationAction,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Button,
  Breadcrumbs,
  Link,
  Typography,
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  StepButton,
  Pagination,
  Tabs,
  Tab,
  MenuList,
  MenuItem,
  Menu,
  AppBar,
  Toolbar,
  IconButton
} from "@mui/material";
import {
  Restore as RestoreIcon,
  Favorite as FavoriteIcon,
  LocationOn as LocationOnIcon,
  Home as HomeIcon,
  Settings as SettingsIcon,
  Menu as MenuIcon,
  MoreVert as MoreVertIcon
} from "@mui/icons-material";
import { useState } from "react";

const steps = [
  'Select campaign settings',
  'Create an ad group', 
  'Create an ad'
];

export default function NavigationDemo() {
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [tabValue, setTabValue] = useState(0);
  const [page, setPage] = useState(1);
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <Stack spacing={4} sx={{ mt: 2 }}>
      <Typography variant="h4">Navigation Components</Typography>
      
      {/* App Bar */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>App Bar</Typography>
        <AppBar position="static" sx={{ mb: 2 }}>
          <Toolbar>
            <IconButton edge="start" color="inherit" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              App Bar Example
            </Typography>
            <IconButton 
              color="inherit" 
              onClick={(e) => setAnchorEl(e.currentTarget)}
            >
              <MoreVertIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
        
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>Profile</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Settings</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Logout</MenuItem>
        </Menu>
      </Paper>

      {/* Tabs */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Tabs Navigation</Typography>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
            <Tab label="Tab One" />
            <Tab label="Tab Two" />
            <Tab label="Tab Three" />
            <Tab label="Disabled" disabled />
          </Tabs>
        </Box>
        <Box sx={{ p: 2 }}>
          {tabValue === 0 && <Typography>Content for Tab One</Typography>}
          {tabValue === 1 && <Typography>Content for Tab Two</Typography>}
          {tabValue === 2 && <Typography>Content for Tab Three</Typography>}
        </Box>
      </Paper>
      
      {/* Bottom Navigation */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Bottom Navigation</Typography>
        <BottomNavigation
          value={value}
          onChange={(e, v) => setValue(v)}
          sx={{ width: '100%', maxWidth: 500 }}
        >
          <BottomNavigationAction label="Recent" icon={<RestoreIcon />} />
          <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
          <BottomNavigationAction label="Nearby" icon={<LocationOnIcon />} />
        </BottomNavigation>
      </Paper>

      {/* Drawer */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Drawer</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Open Drawer
        </Button>

        <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
          <Box sx={{ width: 250 }}>
            <List>
              <ListItem disablePadding>
                <ListItemButton onClick={() => setOpen(false)}>
                  <ListItemIcon>
                    <HomeIcon />
                  </ListItemIcon>
                  <ListItemText primary="Home" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => setOpen(false)}>
                  <ListItemIcon>
                    <SettingsIcon />
                  </ListItemIcon>
                  <ListItemText primary="Settings" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => setOpen(false)}>
                  <ListItemIcon>
                    <FavoriteIcon />
                  </ListItemIcon>
                  <ListItemText primary="Favorites" />
                </ListItemButton>
              </ListItem>
            </List>
          </Box>
        </Drawer>
      </Paper>

      {/* Breadcrumbs */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Breadcrumbs</Typography>
        <Stack spacing={2}>
          <Breadcrumbs>
            <Link underline="hover" color="inherit" href="#" onClick={(e) => e.preventDefault()}>
              Home
            </Link>
            <Link underline="hover" color="inherit" href="#" onClick={(e) => e.preventDefault()}>
              Category
            </Link>
            <Link underline="hover" color="inherit" href="#" onClick={(e) => e.preventDefault()}>
              Subcategory
            </Link>
            <Typography color="text.primary">Current Page</Typography>
          </Breadcrumbs>
          
          <Breadcrumbs separator="›">
            <Link underline="hover" color="inherit" href="#" onClick={(e) => e.preventDefault()}>
              Material-UI
            </Link>
            <Link underline="hover" color="inherit" href="#" onClick={(e) => e.preventDefault()}>
              Core
            </Link>
            <Typography color="text.primary">Navigation</Typography>
          </Breadcrumbs>
        </Stack>
      </Paper>

      {/* Stepper */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Stepper</Typography>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => (
            <Step key={label}>
              <StepButton onClick={() => setActiveStep(index)}>
                {label}
              </StepButton>
            </Step>
          ))}
        </Stepper>
        <Box sx={{ mt: 2 }}>
          <Button 
            disabled={activeStep === 0} 
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
          >
            Back
          </Button>
          <Button 
            disabled={activeStep === steps.length - 1} 
            onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
            sx={{ ml: 1 }}
            variant="contained"
          >
            Next
          </Button>
        </Box>
      </Paper>

      {/* Pagination */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Pagination</Typography>
        <Stack spacing={2}>
          <Pagination 
            count={10} 
            page={page} 
            onChange={(e, value) => setPage(value)} 
            color="primary" 
          />
          <Pagination 
            count={10} 
            variant="outlined" 
            color="secondary" 
          />
          <Pagination 
            count={10} 
            shape="rounded" 
          />
        </Stack>
      </Paper>

      <Box sx={{ p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
        <Typography color="success.dark">
          ✅ Navigation Demo is working! All navigation components are displayed above.
        </Typography>
      </Box>
    </Stack>
  );
}
