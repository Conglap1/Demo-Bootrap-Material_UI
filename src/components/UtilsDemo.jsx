import {
  Stack,
  ClickAwayListener,
  Tooltip,
  Button,
  Zoom,
  Fade,
  Grow,
  Slide,
  Collapse,
  Typography,
  Box,
  Modal,
  Backdrop,
  Popper,
  Paper,
  TextField,
  Popover,
  Portal,
  ButtonGroup,
  useTheme,
  useMediaQuery
} from "@mui/material";
import { useState, useRef } from "react";

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function UtilsDemo() {
  const [clickAwayOpen, setClickAwayOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [collapseOpen, setCollapseOpen] = useState(false);
  const [popperOpen, setPopperOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);
  const [slideIn, setSlideIn] = useState(true);
  const [portalOpen, setPortalOpen] = useState(false);
  
  const anchorRef = useRef(null);
  const [popoverAnchor, setPopoverAnchor] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery('(max-width:600px)');

  const handlePopoverClick = (event) => {
    setPopoverAnchor(event.currentTarget);
    setPopoverOpen(true);
  };

  return (
    <Stack spacing={4} sx={{ mt: 2 }}>
      <Typography variant="h4">Utility Components</Typography>

      {/* Theme & Media Queries */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Theme & Responsive Utils</Typography>
        <Stack spacing={2}>
          <Typography>
            Current theme mode: <strong>{theme.palette.mode}</strong>
          </Typography>
          <Typography>
            Screen size: <strong>{isMobile ? 'Mobile' : 'Desktop'}</strong>
          </Typography>
          <Box sx={{ 
            p: 2, 
            bgcolor: 'primary.main', 
            color: 'primary.contrastText',
            borderRadius: 1
          }}>
            Primary color box
          </Box>
        </Stack>
      </Paper>

      {/* Click Away Listener */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Click Away Listener</Typography>
        <ClickAwayListener onClickAway={() => setClickAwayOpen(false)}>
          <Box>
            <Button 
              variant={clickAwayOpen ? 'contained' : 'outlined'} 
              onClick={() => setClickAwayOpen(!clickAwayOpen)}
            >
              {clickAwayOpen ? 'Click away to close' : 'Click to open'}
            </Button>
            {clickAwayOpen && (
              <Box sx={{ mt: 1, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
                <Typography>Click outside this area to close</Typography>
                <TextField label="Input field" size="small" sx={{ mt: 1 }} />
              </Box>
            )}
          </Box>
        </ClickAwayListener>
      </Paper>

      {/* Tooltips with different transitions */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Tooltips & Transitions</Typography>
        <ButtonGroup variant="outlined" spacing={2}>
          <Tooltip title="Zoom Transition" TransitionComponent={Zoom}>
            <Button>Zoom</Button>
          </Tooltip>
          <Tooltip title="Fade Transition" TransitionComponent={Fade}>
            <Button>Fade</Button>
          </Tooltip>
          <Tooltip title="Grow Transition" TransitionComponent={Grow}>
            <Button>Grow</Button>
          </Tooltip>
          <Tooltip 
            title="Custom tooltip with arrow" 
            arrow
            placement="top"
          >
            <Button>Arrow</Button>
          </Tooltip>
        </ButtonGroup>
      </Paper>

      {/* Modal */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Modal</Typography>
        <Button variant="contained" onClick={() => setModalOpen(true)}>
          Open Modal
        </Button>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          closeAfterTransition
          BackdropComponent={Backdrop}
          BackdropProps={{
            timeout: 500,
          }}
        >
          <Fade in={modalOpen}>
            <Box sx={modalStyle}>
              <Typography variant="h6" component="h2">
                Modal Title
              </Typography>
              <Typography sx={{ mt: 2 }}>
                This is the modal content. Click outside, press ESC, or use the button to close.
              </Typography>
              <TextField 
                label="Input in modal" 
                fullWidth 
                sx={{ mt: 2 }} 
              />
              <Button 
                sx={{ mt: 2 }} 
                variant="contained" 
                onClick={() => setModalOpen(false)}
              >
                Close Modal
              </Button>
            </Box>
          </Fade>
        </Modal>
      </Paper>

      {/* Collapse & Transitions */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Collapse & Transitions</Typography>
        <Stack spacing={2}>
          <Button onClick={() => setCollapseOpen(!collapseOpen)}>
            {collapseOpen ? 'Hide' : 'Show'} Collapse Content
          </Button>
          <Collapse in={collapseOpen}>
            <Box sx={{ p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
              <Typography variant="h6" gutterBottom>Collapsed Content</Typography>
              <Typography>
                This content can be collapsed and expanded with a smooth transition.
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Typography>
            </Box>
          </Collapse>

          <ButtonGroup variant="outlined">
            <Button onClick={() => setFadeIn(!fadeIn)}>Toggle Fade</Button>
            <Button onClick={() => setSlideIn(!slideIn)}>Toggle Slide</Button>
          </ButtonGroup>
          
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', minHeight: 60 }}>
            <Fade in={fadeIn}>
              <Box sx={{ p: 2, bgcolor: 'primary.light', color: 'white', borderRadius: 1 }}>
                Fade Transition
              </Box>
            </Fade>
            
            <Slide direction="up" in={slideIn}>
              <Box sx={{ p: 2, bgcolor: 'secondary.light', color: 'white', borderRadius: 1 }}>
                Slide Transition
              </Box>
            </Slide>
          </Box>
        </Stack>
      </Paper>

      {/* Popper */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Popper</Typography>
        <Button 
          ref={anchorRef}
          variant="outlined"
          onClick={() => setPopperOpen(!popperOpen)}
        >
          Toggle Popper
        </Button>
        <Popper 
          open={popperOpen} 
          anchorEl={anchorRef.current} 
          placement="bottom-start"
          transition
        >
          {({ TransitionProps }) => (
            <Fade {...TransitionProps} timeout={350}>
              <Paper sx={{ p: 2, mt: 1, maxWidth: 300, border: 1, borderColor: 'grey.300' }}>
                <Typography variant="h6" gutterBottom>Popper Content</Typography>
                <Typography variant="body2">
                  This is a popper! It can contain any content and is positioned relative to its anchor.
                </Typography>
                <TextField label="Input in popper" size="small" sx={{ mt: 1 }} />
              </Paper>
            </Fade>
          )}
        </Popper>
      </Paper>

      {/* Popover */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Popover</Typography>
        <Button variant="outlined" onClick={handlePopoverClick}>
          Open Popover
        </Button>
        <Popover
          open={popoverOpen}
          anchorEl={popoverAnchor}
          onClose={() => {setPopoverOpen(false); setPopoverAnchor(null);}}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
        >
          <Box sx={{ p: 3, maxWidth: 300 }}>
            <Typography variant="h6" gutterBottom>Popover Content</Typography>
            <Typography variant="body2" gutterBottom>
              This is a popover with more complex content and better positioning.
            </Typography>
            <TextField label="Search" size="small" sx={{ mt: 1 }} fullWidth />
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <Button 
                size="small" 
                variant="contained"
                onClick={() => {setPopoverOpen(false); setPopoverAnchor(null);}}
              >
                Apply
              </Button>
              <Button 
                size="small"
                onClick={() => {setPopoverOpen(false); setPopoverAnchor(null);}}
              >
                Close
              </Button>
            </Stack>
          </Box>
        </Popover>
      </Paper>

      {/* Portal */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Portal</Typography>
        <Button variant="contained" onClick={() => setPortalOpen(!portalOpen)}>
          {portalOpen ? 'Hide' : 'Show'} Portal Content
        </Button>
        {portalOpen && (
          <Portal>
            <Box sx={{
              position: 'fixed',
              top: 20,
              right: 20,
              p: 2,
              bgcolor: 'warning.main',
              color: 'warning.contrastText',
              borderRadius: 1,
              boxShadow: 3,
              zIndex: 1300
            }}>
              <Typography variant="h6">Portal Content!</Typography>
              <Typography variant="body2">
                This is rendered outside the normal component tree.
              </Typography>
            </Box>
          </Portal>
        )}
      </Paper>

      <Box sx={{ p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
        <Typography color="success.dark">
          ✅ Utils Demo with advanced Material-UI utilities and transitions!
        </Typography>
      </Box>
    </Stack>
  );
}
