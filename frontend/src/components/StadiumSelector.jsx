import React from 'react';
import { Container, Typography, Box, Paper, Grid, Button, IconButton } from '@mui/material';

function StadiumSelector({ stadiumsList, onSelect, onBack }) {
  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Button variant="outlined" onClick={onBack} sx={{ mr: 2 }}>
          Back
        </Button>
        <Typography variant="h4" fontWeight="bold">
          Select Stadium
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {stadiumsList.map((stadium) => (
          <Grid item xs={12} sm={6} key={stadium.id}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'scale(1.02)', bgcolor: '#f0f4ff' }
              }}
              onClick={() => onSelect(stadium.id)}
            >
              <Typography variant="h3" color="primary.main" mb={2}>🏟️</Typography>
              <Typography variant="h6" align="center" gutterBottom>
                {stadium.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stadium.gateCount} Gates
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default StadiumSelector;
