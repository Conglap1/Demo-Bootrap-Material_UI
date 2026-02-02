import {
  Card,
  CardContent,
  Typography,
  Chip,
  Avatar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemAvatar,
  Badge,
  Tooltip,
  Divider,
  Breadcrumbs,
  Link,
  CardMedia,
  CardActions,
  Button
} from "@mui/material";
import { Star as StarIcon, Person as PersonIcon, Home as HomeIcon } from "@mui/icons-material";

const tableData = [
  { name: 'Cupcake', calories: 305, fat: 3.7, carbs: 67, protein: 4.3 },
  { name: 'Donut', calories: 452, fat: 25.0, carbs: 51, protein: 4.9 },
  { name: 'Eclair', calories: 262, fat: 16.0, carbs: 24, protein: 6.0 },
];

export default function DataDisplayDemo() {
  return (
    <Stack spacing={3} sx={{ mt: 3 }}>
      {/* Cards */}
      <Typography variant="h6">Cards</Typography>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <Card sx={{ maxWidth: 345 }}>
          <CardContent>
            <Typography variant="h6">Simple Card</Typography>
            <Typography>Nội dung hiển thị cơ bản</Typography>
          </CardContent>
        </Card>
        
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140, bgcolor: 'grey.300' }}
            title="Card Media"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              Media Card
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Card có hình ảnh và actions
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Share</Button>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Stack>

      {/* Chips & Avatars */}
      <Typography variant="h6">Chips & Avatars</Typography>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <Chip label="Basic Chip" />
        <Chip label="Clickable" onClick={() => {}} />
        <Chip label="Deletable" onDelete={() => {}} />
        <Chip label="With Icon" icon={<StarIcon />} />
        <Avatar>A</Avatar>
        <Avatar sx={{ bgcolor: 'primary.main' }}>B</Avatar>
        <Badge badgeContent={4} color="primary">
          <Avatar>C</Avatar>
        </Badge>
      </Stack>

      {/* Table */}
      <Typography variant="h6">Table</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Dessert</TableCell>
              <TableCell align="right">Calories</TableCell>
              <TableCell align="right">Fat (g)</TableCell>
              <TableCell align="right">Carbs (g)</TableCell>
              <TableCell align="right">Protein (g)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tableData.map((row) => (
              <TableRow key={row.name}>
                <TableCell component="th" scope="row">{row.name}</TableCell>
                <TableCell align="right">{row.calories}</TableCell>
                <TableCell align="right">{row.fat}</TableCell>
                <TableCell align="right">{row.carbs}</TableCell>
                <TableCell align="right">{row.protein}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* List */}
      <Typography variant="h6">Lists</Typography>
      <Paper sx={{ width: '100%', maxWidth: 360 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <PersonIcon />
            </ListItemIcon>
            <ListItemText primary="Profile" secondary="User profile settings" />
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemAvatar>
              <Avatar>
                <HomeIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Home" secondary="Go to homepage" />
          </ListItem>
        </List>
      </Paper>

      {/* Breadcrumbs */}
      <Typography variant="h6">Breadcrumbs</Typography>
      <Breadcrumbs>
        <Link underline="hover" color="inherit" href="#">
          Material-UI
        </Link>
        <Link underline="hover" color="inherit" href="#">
          Core
        </Link>
        <Typography color="text.primary">Breadcrumb</Typography>
      </Breadcrumbs>

      {/* Tooltips */}
      <Typography variant="h6">Tooltips</Typography>
      <Stack direction="row" spacing={2}>
        <Tooltip title="Delete">
          <Button>Hover me</Button>
        </Tooltip>
        <Tooltip title="Add" placement="top">
          <Button>Top</Button>
        </Tooltip>
        <Tooltip title="Add" placement="right">
          <Button>Right</Button>
        </Tooltip>
      </Stack>
    </Stack>
  );
}
