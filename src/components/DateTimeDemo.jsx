import {
  Stack,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid
} from "@mui/material";
import { useState } from "react";

export default function DateTimeDemo() {
  const [selectedDate, setSelectedDate] = useState('2024-01-01');
  const [selectedTime, setSelectedTime] = useState('12:00');
  const [selectedDateTime, setSelectedDateTime] = useState('2024-01-01T12:00');
  const [month, setMonth] = useState('1');
  const [year, setYear] = useState('2024');

  const months = [
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' },
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '7', label: 'July' },
    { value: '8', label: 'August' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' }
  ];

  const years = Array.from({ length: 21 }, (_, i) => 2020 + i);

  return (
    <Stack spacing={3} sx={{ mt: 2 }}>
      <Typography variant="h6">Date & Time Components</Typography>
      
      {/* HTML5 Date/Time Inputs */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          HTML5 Date & Time Inputs
        </Typography>
        
        <Stack spacing={3}>
          {/* Date Input */}
          <Box>
            <Typography variant="subtitle1" gutterBottom>Date Picker</Typography>
            <TextField
              label="Select Date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              fullWidth
            />
          </Box>

          {/* Time Input */}
          <Box>
            <Typography variant="subtitle1" gutterBottom>Time Picker</Typography>
            <TextField
              label="Select Time"
              type="time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              fullWidth
            />
          </Box>

          {/* DateTime Input */}
          <Box>
            <Typography variant="subtitle1" gutterBottom>Date Time Picker</Typography>
            <TextField
              label="Select Date & Time"
              type="datetime-local"
              value={selectedDateTime}
              onChange={(e) => setSelectedDateTime(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
              fullWidth
            />
          </Box>

          {/* Week Input */}
          <Box>
            <Typography variant="subtitle1" gutterBottom>Week Picker</Typography>
            <TextField
              label="Select Week"
              type="week"
              InputLabelProps={{
                shrink: true,
              }}
              fullWidth
            />
          </Box>

          {/* Month Input */}
          <Box>
            <Typography variant="subtitle1" gutterBottom>Month Picker</Typography>
            <TextField
              label="Select Month"
              type="month"
              InputLabelProps={{
                shrink: true,
              }}
              fullWidth
            />
          </Box>
        </Stack>
      </Paper>

      {/* Custom Date Selectors */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Custom Date Selectors with Select Components
        </Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Month</InputLabel>
              <Select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                label="Month"
              >
                {months.map((month) => (
                  <MenuItem key={month.value} value={month.value}>
                    {month.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Year</InputLabel>
              <Select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                label="Year"
              >
                {years.map((year) => (
                  <MenuItem key={year} value={year.toString()}>
                    {year}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Box sx={{ mt: 2, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
          <Typography variant="body2">
            Selected: {months.find(m => m.value === month)?.label} {year}
          </Typography>
        </Box>
      </Paper>

      {/* Current selections display */}
      <Paper sx={{ p: 3, bgcolor: 'grey.50' }}>
        <Typography variant="subtitle1" gutterBottom>Current Selections:</Typography>
        <Stack spacing={1}>
          <Typography variant="body2">📅 Date: {selectedDate}</Typography>
          <Typography variant="body2">🕐 Time: {selectedTime}</Typography>
          <Typography variant="body2">📅🕐 DateTime: {selectedDateTime}</Typography>
        </Stack>
        
        <Button 
          variant="contained" 
          sx={{ mt: 2 }} 
          onClick={() => {
            const now = new Date();
            const today = now.toISOString().split('T')[0];
            const currentTime = now.toTimeString().slice(0, 5);
            const currentDateTime = now.toISOString().slice(0, 16);
            
            setSelectedDate(today);
            setSelectedTime(currentTime);
            setSelectedDateTime(currentDateTime);
          }}
        >
          Set to Current Date/Time
        </Button>
      </Paper>

      {/* Info Note */}
      <Paper sx={{ p: 2, bgcolor: 'warning.light' }}>
        <Typography variant="body2">
          📝 <strong>Note:</strong> For advanced date/time components with more features, you can install 
          <code style={{ margin: '0 4px', padding: '2px 4px', backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: '2px' }}>
            @mui/x-date-pickers
          </code> 
          package which provides DatePicker, TimePicker, DateTimePicker, and more sophisticated components.
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          Installation: <code style={{ backgroundColor: 'rgba(0,0,0,0.1)', padding: '2px 4px', borderRadius: '2px' }}>
            npm install @mui/x-date-pickers
          </code>
        </Typography>
      </Paper>
    </Stack>
  );
}