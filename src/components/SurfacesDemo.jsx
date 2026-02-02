import {
  Stack,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Button,
  AppBar,
  Toolbar
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon, MoreVert as MoreVertIcon } from "@mui/icons-material";

export default function SurfacesDemo() {
  return (
    <Stack spacing={3} sx={{ mt: 2 }}>
      {/* Paper */}
      <Typography variant="h6">Paper</Typography>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <Paper elevation={1} sx={{ p: 2, width: 120, textAlign: 'center' }}>
          Elevation 1
        </Paper>
        <Paper elevation={3} sx={{ p: 2, width: 120, textAlign: 'center' }}>
          Elevation 3
        </Paper>
        <Paper elevation={6} sx={{ p: 2, width: 120, textAlign: 'center' }}>
          Elevation 6
        </Paper>
        <Paper variant="outlined" sx={{ p: 2, width: 120, textAlign: 'center' }}>
          Outlined
        </Paper>
      </Stack>

      {/* App Bar */}
      <Typography variant="h6">App Bar</Typography>
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            App Bar Title
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>

      {/* Cards */}
      <Typography variant="h6">Cards</Typography>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <Card sx={{ maxWidth: 300 }}>
          <CardHeader
            title="Card with Header"
            subheader="September 14, 2016"
          />
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              This is a more complex card with header and actions.
            </Typography>
          </CardContent>
          <CardActions disableSpacing>
            <Button size="small">Learn More</Button>
            <Button size="small">Share</Button>
          </CardActions>
        </Card>

        <Card sx={{ maxWidth: 300 }}>
          <CardContent>
            <Typography variant="h5" component="div">
              Simple Card
            </Typography>
            <Typography sx={{ mb: 1.5 }} color="text.secondary">
              adjective
            </Typography>
            <Typography variant="body2">
              well meaning and kindly.
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Stack>

      {/* Accordions */}
      <Typography variant="h6">Accordions</Typography>
      <Stack spacing={1}>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Accordion 1</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
              malesuada lacus ex, sit amet blandit leo lobortis eget.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Accordion 2</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
              malesuada lacus ex, sit amet blandit leo lobortis eget.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion disabled>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Disabled Accordion</Typography>
          </AccordionSummary>
        </Accordion>
      </Stack>
    </Stack>
  );
}
