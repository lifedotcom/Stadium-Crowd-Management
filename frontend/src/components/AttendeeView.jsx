import React from 'react';
import { Typography, Box, Paper, Grid, Chip } from '@mui/material';

function getBusynessColor(level) {
  if (level <= 3) return 'success';
  if (level <= 7) return 'warning';
  return 'error';
}

function AttendeeView({ stadiumData, socket }) {
  // Sort gates so we can highlight the best one
  const sortedGates = [...stadiumData.gates].sort((a, b) => a.busyness - b.busyness);
  const bestGate = sortedGates[0];

  return (
    <Box>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>Live Gate Status</Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          Real-time occupancy levels for all gates.
        </Typography>
        {bestGate && (
          <Paper elevation={4} sx={{ p: 2, mt: 2, bgcolor: 'e8f5e9', border: '2px solid #4caf50' }}>
            <Typography variant="h6" color="success.main" fontWeight="bold">
              🌟 Recommended Gate: {bestGate.name}
            </Typography>
            <Typography variant="body2">
              Currently the least crowded (Level {bestGate.busyness}/10)
            </Typography>
          </Paper>
        )}
      </Box>

      <Grid container spacing={2}>
        {stadiumData.gates.map((gate) => (
          <Grid item xs={12} sm={6} md={4} key={gate.id}>
            <Paper elevation={2} sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Typography variant="h6">{gate.name}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 1 }}>
                <Typography variant="h5" sx={{ mr: 1 }}>👥</Typography>
                <Typography variant="h4" fontWeight="bold" color={`${getBusynessColor(gate.busyness)}.main`}>
                  {gate.busyness}
                </Typography>
                <Typography variant="body2" sx={{ ml: 0.5, mt: 1 }}>/10</Typography>
              </Box>
              <Chip 
                label={gate.busyness >= 9 ? 'Overcrowded' : gate.busyness >= 6 ? 'Busy' : 'Clear'} 
                color={getBusynessColor(gate.busyness)} 
                size="small" 
              />
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default AttendeeView;
