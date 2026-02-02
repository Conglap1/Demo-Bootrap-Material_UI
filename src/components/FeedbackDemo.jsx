import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Stack,
  Snackbar,
  CircularProgress,
  LinearProgress,
  Backdrop,
  Skeleton,
  Typography,
  Box,
  AlertTitle
} from "@mui/material";
import { useState } from "react";

export default function FeedbackDemo() {
  const [open, setOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [backdropOpen, setBackdropOpen] = useState(false);
  const [progress, setProgress] = useState(50);

  const handleBackdropClose = () => {
    setBackdropOpen(false);
  };

  return (
    <Stack spacing={3} sx={{ mt: 3 }}>
      {/* Alerts */}
      <Typography variant="h6">Alerts</Typography>
      <Stack spacing={2}>
        <Alert severity="success">
          <AlertTitle>Success</AlertTitle>
          Thao tác thành công!
        </Alert>
        <Alert severity="info">Thông tin hệ thống</Alert>
        <Alert severity="warning">Cảnh báo quan trọng</Alert>
        <Alert severity="error">Đã xảy ra lỗi</Alert>
      </Stack>

      {/* Dialog */}
      <Typography variant="h6">Dialog</Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Mở Dialog
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Confirm Action</DialogTitle>
        <DialogContent>
          Bạn có chắc chắn muốn thực hiện hành động này không?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Hủy</Button>
          <Button onClick={() => setOpen(false)} variant="contained">
            Xác nhận
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Typography variant="h6">Snackbar</Typography>
      <Button 
        variant="outlined" 
        onClick={() => setSnackbarOpen(true)}
      >
        Hiện Snackbar
      </Button>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        message="Đây là snackbar notification"
        action={
          <Button color="inherit" size="small" onClick={() => setSnackbarOpen(false)}>
            Đóng
          </Button>
        }
      />

      {/* Progress */}
      <Typography variant="h6">Progress Indicators</Typography>
      <Stack spacing={2}>
        <Box display="flex" alignItems="center" gap={2}>
          <CircularProgress />
          <CircularProgress color="secondary" />
          <CircularProgress variant="determinate" value={75} />
        </Box>
        
        <LinearProgress />
        <LinearProgress color="secondary" />
        <LinearProgress variant="determinate" value={progress} />
        
        <Box>
          <Button onClick={() => setProgress(Math.min(100, progress + 10))}>
            Tăng Progress
          </Button>
          <Button onClick={() => setProgress(Math.max(0, progress - 10))} sx={{ ml: 1 }}>
            Giảm Progress
          </Button>
        </Box>
      </Stack>

      {/* Backdrop */}
      <Typography variant="h6">Backdrop</Typography>
      <Button variant="contained" onClick={() => setBackdropOpen(true)}>
        Hiện Backdrop
      </Button>
      
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={backdropOpen}
        onClick={handleBackdropClose}
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      {/* Skeleton */}
      <Typography variant="h6">Skeleton Loading</Typography>
      <Stack spacing={1}>
        <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
        <Skeleton variant="rectangular" width={210} height={60} />
        <Skeleton variant="rounded" width={210} height={60} />
        <Skeleton variant="circular" width={40} height={40} />
      </Stack>
    </Stack>
  );
}
