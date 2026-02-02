import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { useState } from "react";

import InputsDemo from "./components/InputsDemo";
import DataDisplayDemo from "./components/DataDisplayDemo";
import FeedbackDemo from "./components/FeedbackDemo";
import NavigationDemo from "./components/NavigationDemo";
import SurfacesDemo from "./components/SurfacesDemo";
import LayoutDemo from "./components/LayoutDemo";
import UtilsDemo from "./components/UtilsDemo";
import DateTimeDemo from "./components/DateTimeDemo";
import BootstrapDemo from "./components/bootstrap/BootstrapDemo";

// Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [tab, setTab] = useState(0);
  const [isBootstrap, setIsBootstrap] = useState(false);

  return (
    <>
      <AppBar position="static" sx={{ bgcolor: isBootstrap ? '#7952b3' : 'primary.main' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6">
            {isBootstrap ? 'Bootstrap' : 'Material UI'} Components Demo
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={isBootstrap}
                onChange={(e) => setIsBootstrap(e.target.checked)}
                color="default"
                sx={{
                  '& .MuiSwitch-thumb': {
                    bgcolor: 'white',
                  },
                  '& .MuiSwitch-track': {
                    bgcolor: 'rgba(255,255,255,0.3)',
                  },
                }}
              />
            }
            label={
              <Typography sx={{ color: 'white', fontWeight: 'bold' }}>
                {isBootstrap ? 'Bootstrap' : 'Material UI'}
              </Typography>
            }
            labelPlacement="start"
          />
        </Toolbar>
      </AppBar>

      {isBootstrap ? (
        <BootstrapDemo />
      ) : (
        <Box sx={{ width: '100%', minHeight: '100vh', bgcolor: 'background.default' }}>
          <Tabs 
            value={tab} 
            onChange={(e, v) => setTab(v)} 
            variant="scrollable" 
            scrollButtons="auto"
            sx={{ px: 2, borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="Inputs" />
            <Tab label="Data Display" />
            <Tab label="Feedback" />
            <Tab label="Navigation" />
            <Tab label="Surfaces" />
            <Tab label="Layout" />
            <Tab label="Utils" />
            <Tab label="Date & Time" />
          </Tabs>

          <Box sx={{ p: 2, width: '100%' }}>
            {tab === 0 && <InputsDemo />}
            {tab === 1 && <DataDisplayDemo />}
            {tab === 2 && <FeedbackDemo />}
            {tab === 3 && <NavigationDemo />}
            {tab === 4 && <SurfacesDemo />}
            {tab === 5 && <LayoutDemo />}
            {tab === 6 && <UtilsDemo />}
            {tab === 7 && <DateTimeDemo />}
          </Box>
        </Box>
      )}
    </>
  );
}

export default App;
