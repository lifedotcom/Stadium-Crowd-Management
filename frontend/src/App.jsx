import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { 
  Container, Typography, Box, Paper, Button, AppBar, Toolbar, 
  Snackbar, Alert, Dialog, DialogTitle, DialogContent, DialogActions 
} from '@mui/material';
import StadiumSelector from './components/StadiumSelector';
import AttendeeView from './components/AttendeeView';
import OrganizerDashboard from './components/OrganizerDashboard';

const socket = io('http://localhost:3000');

function App() {
  const [role, setRole] = useState(null); // 'attendee' or 'organizer'
  const [stadiumsList, setStadiumsList] = useState([]);
  const [selectedStadium, setSelectedStadium] = useState(null); // stadium ID
  const [stadiumData, setStadiumData] = useState(null);
  
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Fetch initial list of stadiums
    fetch('http://localhost:3000/api/stadiums')
      .then(res => res.json())
      .then(data => setStadiumsList(data))
      .catch(err => console.error("Error fetching stadiums:", err));

    socket.on('stadium_state', (data) => {
      setStadiumData(data);
    });

    socket.on('gate_overcrowded', (data) => {
      console.log("Notification received:", data);
      setNotification(data);
    });

    return () => {
      socket.off('stadium_state');
      socket.off('gate_overcrowded');
    };
  }, []);

  const handleSelectStadium = (stadiumId) => {
    setSelectedStadium(stadiumId);
    socket.emit('join_stadium', stadiumId);
  };

  const handleCloseNotification = () => {
    setNotification(null);
  };

  if (!role) {
    return (
      <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom color="primary" fontWeight="bold">
          Smart Stadium
        </Typography>
        <Typography variant="h6" gutterBottom color="text.secondary">
          Select your role to continue
        </Typography>
        <Box sx={{ mt: 5, display: 'flex', gap: 3, justifyContent: 'center' }}>
          <Button variant="contained" size="large" onClick={() => setRole('attendee')}>
            I am an Attendee
          </Button>
          <Button variant="outlined" size="large" color="secondary" onClick={() => setRole('organizer')}>
            I am an Organizer
          </Button>
        </Box>
      </Container>
    );
  }

  if (!selectedStadium) {
    return (
      <StadiumSelector 
        stadiumsList={stadiumsList} 
        onSelect={handleSelectStadium} 
        onBack={() => setRole(null)} 
      />
    );
  }

  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {stadiumData?.name || 'Loading Stadium...'}
          </Typography>
          <Button color="inherit" onClick={() => setSelectedStadium(null)}>
            Change Stadium
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {stadiumData ? (
          role === 'attendee' ? (
             <AttendeeView stadiumData={stadiumData} socket={socket} />
          ) : (
             <OrganizerDashboard stadiumData={stadiumData} socket={socket} />
          )
        ) : (
          <Typography>Loading data...</Typography>
        )}
      </Container>

      {/* Critical Notification Dialog */}
      <Dialog open={!!notification} onClose={handleCloseNotification}>
        <DialogTitle sx={{ color: 'error.main', fontWeight: 'bold' }}>
          ⚠️ Action Required
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" gutterBottom>
            {notification?.message}
          </Typography>
          {notification?.nearestGate && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {notification.nearestGate.message}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseNotification} variant="contained">
            Understood
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
