// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { stadiumsData, findNearestLessCrowdedGate } = require('./stadiums');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// REST Endpoints
app.get('/api/stadiums', (req, res) => {
    // Return summary of all stadiums
    const summary = Object.values(stadiumsData).map(s => ({
        id: s.id,
        name: s.name,
        gateCount: s.gates.length
    }));
    res.json(summary);
});

app.get('/api/stadiums/:id', (req, res) => {
    const stadium = stadiumsData[req.params.id];
    if (stadium) {
        res.json(stadium);
    } else {
        res.status(404).json({ error: 'Stadium not found' });
    }
});

// Socket.IO for live updates
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Join a specific stadium room
    socket.on('join_stadium', (stadiumId) => {
        socket.join(stadiumId);
        console.log(`User ${socket.id} joined stadium ${stadiumId}`);
        // Send current state
        socket.emit('stadium_state', stadiumsData[stadiumId]);
    });

    // Handle updates from Organizer or Attendee
    socket.on('post_update', (data) => {
        // data: { stadiumId, gateId, busyness }
        const { stadiumId, gateId, busyness } = data;
        const stadium = stadiumsData[stadiumId];
        
        if (stadium) {
            const gate = stadium.gates.find(g => g.id === gateId);
            if (gate) {
                gate.busyness = busyness;
                
                // Broadcast updated stadium state
                io.to(stadiumId).emit('stadium_state', stadium);

                // Notification Engine: Check if gate is overcrowded
                if (busyness >= 9) {
                    const nearest = findNearestLessCrowdedGate(stadiumId, gateId, 6); // threshold 6
                    
                    const notification = {
                        stadiumId,
                        overcrowdedGateId: gateId,
                        message: `Gate ${gateId} is more crowded.`,
                        nearestGate: nearest ? {
                            id: nearest.gateId,
                            message: `Gate ${nearest.gateId} is less crowded and is the nearest to the overcrowded gate.`
                        } : {
                            message: "All gates are currently busy. Please wait."
                        }
                    };
                    
                    io.to(stadiumId).emit('gate_overcrowded', notification);
                }
            }
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
