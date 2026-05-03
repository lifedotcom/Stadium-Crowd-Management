import React, { useState } from 'react';
import { Typography, Box, Paper, Grid, Slider, Button, Alert } from '@mui/material';

function OrganizerDashboard({ stadiumData, socket }) {
  const [localBusyness, setLocalBusyness] = useState({});

  const handleSliderChange = (gateId, newValue) => {
    setLocalBusyness({
      ...localBusyness,
      [gateId]: newValue
    });
  };

  const handleUpdateBusyness = (gateId) => {
    const busyness = localBusyness[gateId] !== undefined ? localBusyness[gateId] : stadiumData.gates.find(g => g.id === gateId).busyness;
    socket.emit('post_update', {
      stadiumId: stadiumData.id,
      gateId: gateId,
      busyness: busyness
    });
  };

  const handleEmergencyOverride = (gateId) => {
    setLocalBusyness({ ...localBusyness, [gateId]: 10 });
    socket.emit('post_update', {
      stadiumId: stadiumData.id,
      gateId: gateId,
      busyness: 10
    });
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>Organizer Dashboard</Typography>
        <Typography variant="body1" color="text.secondary">
          Manually override gate occupancy statuses. Updates are broadcasted instantly.
        </Typography>
        <Alert severity="warning" sx={{ mt: 2 }}>
          Setting a gate to 9 or 10 will automatically trigger an Overcrowded Notification to all attendees.
        </Alert>
      </Box>

      <Grid container spacing={3}>
        {stadiumData.gates.map((gate) => {
          const currentVal = localBusyness[gate.id] !== undefined ? localBusyness[gate.id] : gate.busyness;
          return (
            <Grid item xs={12} md={6} key={gate.id}>
              <Paper elevation={3} sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">{gate.name}</Typography>
                  <Typography variant="h5" fontWeight="bold" color={currentVal >= 9 ? 'error.main' : 'text.primary'}>
                    {currentVal}/10
                  </Typography>
                </Box>
                
                <Slider
                  value={currentVal}
                  min={1}
                  max={10}
                  step={1}
                  marks
                  valueLabelDisplay="auto"
                  onChange={(e, val) => handleSliderChange(gate.id, val)}
                  color={currentVal >= 9 ? 'error' : currentVal >= 6 ? 'warning' : 'primary'}
                  sx={{ mb: 2 }}
                />
                
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    fullWidth
                    onClick={() => handleUpdateBusyness(gate.id)}
                  >
                    Update
                  </Button>
                  <Button 
                    variant="outlined" 
                    color="error" 
                    onClick={() => handleEmergencyOverride(gate.id)}
                  >
                    Set Overcrowded
                  </Button>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

export default OrganizerDashboard;
