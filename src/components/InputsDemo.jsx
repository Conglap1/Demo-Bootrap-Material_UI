import {
  Button,
  TextField,
  Stack,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  Switch,
  Slider,
  Rating,
  Select,
  MenuItem,
  InputLabel,
  ToggleButton,
  ToggleButtonGroup,
  ButtonGroup,
  IconButton,
  Fab,
  Typography,
  Chip,
  Avatar,
  Badge,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Box,
  Paper,
  InputAdornment,
  OutlinedInput,
  FilledInput,
  Input
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { 
  Add as AddIcon, 
  Remove as RemoveIcon, 
  Edit as EditIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Search as SearchIcon,
  AccountCircle as AccountCircleIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  Save as SaveIcon
} from "@mui/icons-material";
import { useState } from "react";

const films = [
  { label: "The Shawshank Redemption", year: 1994 },
  { label: "The Godfather", year: 1972 },
  { label: "The Dark Knight", year: 2008 },
  { label: "12 Angry Men", year: 1957 },
  { label: "Schindler's List", year: 1993 },
];

const countries = [
  { code: 'VN', label: 'Vietnam' },
  { code: 'US', label: 'United States' },
  { code: 'GB', label: 'United Kingdom' },
  { code: 'JP', label: 'Japan' },
];

const speedDialActions = [
  { icon: <PrintIcon />, name: 'Print' },
  { icon: <ShareIcon />, name: 'Share' },
  { icon: <SaveIcon />, name: 'Save' },
];

export default function InputsDemo() {
  const [sliderValue, setSliderValue] = useState(30);
  const [rating, setRating] = useState(2);
  const [selectValue, setSelectValue] = useState('');
  const [toggleValue, setToggleValue] = useState('web');
  const [radioValue, setRadioValue] = useState('option1');
  const [switchChecked, setSwitchChecked] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [chips, setChips] = useState(['React', 'Material-UI', 'JavaScript']);

  return (
    <Stack spacing={4} sx={{ mt: 2 }}>
      {/* Text Fields */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Text Inputs</Typography>
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <TextField label="Standard TextField" />
            <TextField label="Outlined" variant="outlined" />
            <TextField label="Filled" variant="filled" />
          </Stack>
          
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <TextField 
              label="Password" 
              type={showPassword ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <TextField 
              label="With Icon" 
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
          
          <TextField label="Multiline" multiline rows={3} />
          <TextField label="Helper Text" helperText="This is helper text" />
          <TextField label="Error State" error helperText="Something went wrong" />
        </Stack>
      </Paper>

      {/* Autocomplete */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Autocomplete & Select</Typography>
        <Stack spacing={3}>
          <Autocomplete
            options={films}
            getOptionLabel={(option) => `${option.label} (${option.year})`}
            renderInput={(params) => (
              <TextField {...params} label="Movies Autocomplete" />
            )}
          />
          
          <Autocomplete
            multiple
            options={countries}
            getOptionLabel={(option) => option.label}
            renderInput={(params) => (
              <TextField {...params} label="Multiple Countries" />
            )}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip key={option.code} label={option.label} {...getTagProps({ index })} />
              ))
            }
          />

          <FormControl fullWidth>
            <InputLabel>Select Option</InputLabel>
            <Select value={selectValue} onChange={(e) => setSelectValue(e.target.value)}>
              <MenuItem value="">None</MenuItem>
              <MenuItem value={10}>Ten</MenuItem>
              <MenuItem value={20}>Twenty</MenuItem>
              <MenuItem value={30}>Thirty</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {/* Buttons */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Buttons & Actions</Typography>
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Button variant="contained">Contained</Button>
            <Button variant="outlined">Outlined</Button>
            <Button variant="text">Text</Button>
            <Button variant="contained" disabled>Disabled</Button>
            <Button variant="contained" color="secondary">Secondary</Button>
            <Button variant="contained" color="error">Error</Button>
            <Button variant="contained" color="warning">Warning</Button>
            <Button variant="contained" color="success">Success</Button>
          </Stack>

          <ButtonGroup variant="contained">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>

          <Stack direction="row" spacing={2} flexWrap="wrap" alignItems="center">
            <IconButton color="primary"><AddIcon /></IconButton>
            <IconButton color="secondary"><RemoveIcon /></IconButton>
            <Fab color="primary" size="small"><EditIcon /></Fab>
            <Fab color="secondary" size="medium"><AddIcon /></Fab>
            
            <Badge badgeContent={4} color="primary">
              <IconButton><AccountCircleIcon /></IconButton>
            </Badge>
            
            <Badge badgeContent={99} color="error" max={99}>
              <Button variant="outlined">Notifications</Button>
            </Badge>
          </Stack>

          {/* Speed Dial */}
          <Box sx={{ position: 'relative', height: 120, border: '1px dashed grey', borderRadius: 1 }}>
            <Typography variant="body2" sx={{ p: 1 }}>Speed Dial Demo Area</Typography>
            <SpeedDial
              sx={{ position: 'absolute', bottom: 8, right: 8 }}
              icon={<SpeedDialIcon />}
              ariaLabel="SpeedDial example"
            >
              {speedDialActions.map((action) => (
                <SpeedDialAction
                  key={action.name}
                  icon={action.icon}
                  tooltipTitle={action.name}
                />
              ))}
            </SpeedDial>
          </Box>
        </Stack>
      </Paper>

      {/* Selection Controls */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Selection Controls</Typography>
        <Stack spacing={3}>
          <Stack direction="row" spacing={3} flexWrap="wrap">
            <FormControlLabel control={<Checkbox />} label="Basic Checkbox" />
            <FormControlLabel control={<Checkbox defaultChecked />} label="Checked" />
            <FormControlLabel control={<Checkbox indeterminate />} label="Indeterminate" />
            <FormControlLabel control={<Checkbox disabled />} label="Disabled" />
          </Stack>

          <Stack direction="row" spacing={3} flexWrap="wrap">
            <FormControlLabel 
              control={<Switch checked={switchChecked} onChange={(e) => setSwitchChecked(e.target.checked)} />} 
              label="Switch" 
            />
            <FormControlLabel control={<Switch defaultChecked />} label="Default Checked" />
            <FormControlLabel control={<Switch disabled />} label="Disabled" />
            <FormControlLabel control={<Switch color="secondary" defaultChecked />} label="Secondary" />
          </Stack>

          <FormControl>
            <FormLabel>Radio Group</FormLabel>
            <RadioGroup row value={radioValue} onChange={(e) => setRadioValue(e.target.value)}>
              <FormControlLabel value="option1" control={<Radio />} label="Option 1" />
              <FormControlLabel value="option2" control={<Radio />} label="Option 2" />
              <FormControlLabel value="option3" control={<Radio />} label="Option 3" />
              <FormControlLabel value="disabled" control={<Radio />} label="Disabled" disabled />
            </RadioGroup>
          </FormControl>
        </Stack>
      </Paper>

      {/* Sliders & Rating */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Sliders & Rating</Typography>
        <Stack spacing={3}>
          <Box>
            <Typography gutterBottom>Continuous Slider</Typography>
            <Slider
              value={sliderValue}
              onChange={(e, newValue) => setSliderValue(newValue)}
              valueLabelDisplay="auto"
            />
          </Box>

          <Box>
            <Typography gutterBottom>Discrete Slider with Marks</Typography>
            <Slider
              value={sliderValue}
              onChange={(e, newValue) => setSliderValue(newValue)}
              valueLabelDisplay="auto"
              step={10}
              marks
              min={0}
              max={100}
            />
          </Box>

          <Stack direction="row" spacing={3} alignItems="center" flexWrap="wrap">
            <Box>
              <Typography gutterBottom>Rating</Typography>
              <Rating
                value={rating}
                onChange={(e, newValue) => setRating(newValue)}
              />
            </Box>
            <Box>
              <Typography gutterBottom>Read-only</Typography>
              <Rating value={4} readOnly />
            </Box>
            <Box>
              <Typography gutterBottom>Half Rating</Typography>
              <Rating value={2.5} precision={0.5} />
            </Box>
          </Stack>
        </Stack>
      </Paper>

      {/* Toggle Buttons */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Toggle Buttons & Chips</Typography>
        <Stack spacing={3}>
          <ToggleButtonGroup
            value={toggleValue}
            exclusive
            onChange={(e, newValue) => setToggleValue(newValue)}
          >
            <ToggleButton value="web">Web</ToggleButton>
            <ToggleButton value="android">Android</ToggleButton>
            <ToggleButton value="ios">iOS</ToggleButton>
          </ToggleButtonGroup>

          <Box>
            <Typography variant="subtitle1" gutterBottom>Interactive Chips</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {chips.map((chip, index) => (
                <Chip
                  key={index}
                  label={chip}
                  onDelete={() => setChips(chips.filter((_, i) => i !== index))}
                  color={index % 2 === 0 ? 'primary' : 'secondary'}
                />
              ))}
              <Chip 
                label="Add Chip" 
                variant="outlined" 
                onClick={() => setChips([...chips, `Chip ${chips.length + 1}`])}
                icon={<AddIcon />}
              />
            </Stack>
          </Box>

          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Chip label="Basic Chip" />
            <Chip label="Clickable" onClick={() => alert('Chip clicked!')} />
            <Chip label="Deletable" onDelete={() => {}} />
            <Chip label="With Avatar" avatar={<Avatar>A</Avatar>} />
            <Chip label="With Icon" icon={<AccountCircleIcon />} color="primary" />
            <Chip label="Outlined" variant="outlined" color="secondary" />
          </Stack>
        </Stack>
      </Paper>
    </Stack>
  );
}
