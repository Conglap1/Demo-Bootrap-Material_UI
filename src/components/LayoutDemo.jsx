import { 
  Grid, 
  Paper, 
  Box, 
  Container, 
  Stack, 
  Typography,
  Divider
} from "@mui/material";

export default function LayoutDemo() {
  return (
    <Stack spacing={4} sx={{ mt: 2 }}>
      {/* Grid System */}
      <Typography variant="h6">Grid System</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'primary.light', color: 'white' }}>
            Header (xs=12)
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>Sidebar 1</Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>Main Content</Paper>
        </Grid>
        <Grid item xs={12} sm={12} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center' }}>Sidebar 2</Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'secondary.light', color: 'white' }}>
            Footer (xs=12)
          </Paper>
        </Grid>
      </Grid>

      {/* Container */}
      <Typography variant="h6">Container</Typography>
      <Container maxWidth="sm" sx={{ bgcolor: 'grey.100', py: 2 }}>
        <Typography>Container maxWidth="sm"</Typography>
        <Typography variant="body2">This content is constrained by the container.</Typography>
      </Container>

      <Container maxWidth="md" sx={{ bgcolor: 'grey.200', py: 2 }}>
        <Typography>Container maxWidth="md"</Typography>
        <Typography variant="body2">This container is slightly wider.</Typography>
      </Container>

      {/* Box Layout */}
      <Typography variant="h6">Box Layout</Typography>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ 
          p: 2, 
          bgcolor: 'primary.main', 
          color: 'white', 
          borderRadius: 1,
          minWidth: 120,
          textAlign: 'center'
        }}>
          Box 1
        </Box>
        <Box sx={{ 
          p: 2, 
          bgcolor: 'secondary.main', 
          color: 'white', 
          borderRadius: 1,
          minWidth: 120,
          textAlign: 'center'
        }}>
          Box 2
        </Box>
        <Box sx={{ 
          p: 2, 
          bgcolor: 'error.main', 
          color: 'white', 
          borderRadius: 1,
          minWidth: 120,
          textAlign: 'center'
        }}>
          Box 3
        </Box>
      </Box>

      {/* Stack Layout */}
      <Typography variant="h6">Stack Layout</Typography>
      <Box>
        <Typography variant="subtitle2" gutterBottom>Vertical Stack</Typography>
        <Stack spacing={2} sx={{ maxWidth: 300 }}>
          <Paper sx={{ p: 1, textAlign: 'center' }}>Item 1</Paper>
          <Paper sx={{ p: 1, textAlign: 'center' }}>Item 2</Paper>
          <Paper sx={{ p: 1, textAlign: 'center' }}>Item 3</Paper>
        </Stack>
      </Box>

      <Box>
        <Typography variant="subtitle2" gutterBottom>Horizontal Stack</Typography>
        <Stack direction="row" spacing={2}>
          <Paper sx={{ p: 2, minWidth: 80, textAlign: 'center' }}>A</Paper>
          <Paper sx={{ p: 2, minWidth: 80, textAlign: 'center' }}>B</Paper>
          <Paper sx={{ p: 2, minWidth: 80, textAlign: 'center' }}>C</Paper>
        </Stack>
      </Box>

      <Divider />

      {/* Complex Layout Example */}
      <Typography variant="h6">Complex Layout Example</Typography>
      <Paper sx={{ p: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Box sx={{ 
              bgcolor: 'primary.main', 
              color: 'white', 
              p: 2, 
              textAlign: 'center',
              borderRadius: 1
            }}>
              Navigation Bar
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Stack spacing={2}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6">Article Title</Typography>
                <Typography variant="body2" color="text.secondary">
                  Article content goes here...
                </Typography>
              </Paper>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6">Another Article</Typography>
                <Typography variant="body2" color="text.secondary">
                  More content here...
                </Typography>
              </Paper>
            </Stack>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
              <Typography variant="h6" gutterBottom>Sidebar</Typography>
              <Stack spacing={1}>
                <Typography variant="body2">• Link 1</Typography>
                <Typography variant="body2">• Link 2</Typography>
                <Typography variant="body2">• Link 3</Typography>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Stack>
  );
}
