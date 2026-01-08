import React, { useState } from 'react';
import { 
    Card, CardMedia, CardContent, Typography, Box, Chip, Button, 
    Dialog, DialogContent, IconButton, Grid, Divider 
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SpeedIcon from '@mui/icons-material/Speed';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import EventSeatIcon from '@mui/icons-material/EventSeat';

const JetCard = ({ jet }) => {
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const formatSpeed = (speed) => {
        if (!speed) return "N/A";
        const val = speed.toLowerCase();

        if (val.includes('mach')) {
            const machValue = speed.match(/[0-9.]+/);
            if (machValue) {
                const knots = Math.round(parseFloat(machValue[0]) * 573.45);
                return `${knots} KNOTS (Mach ${machValue[0]})`;
            }
            return `${speed} (High Speed)`;
        }

        const numericPart = speed.replace(/[^0-9]/g, '');
        return numericPart ? `${numericPart} KNOTS` : speed;
    };

    const handleContactScroll = () => {
        handleClose();
        setTimeout(() => {
            const contactSection = document.getElementById('contact-section');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    };

    return (
        <>
            <Card sx={{ 
                height: '100%', display: 'flex', flexDirection: 'column', 
                backgroundColor: '#1a1a1a', color: 'white', borderRadius: 0,
                transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.02)' }
            }}>
                <CardMedia
                    component="img"
                    height="240"
                    image={jet.imageUrl}
                    alt={jet.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif" }}>
                            {jet.name}
                        </Typography>
                        <Chip label={jet.category} size="small" sx={{ borderColor: '#d4af37', color: '#d4af37' }} variant="outlined" />
                    </Box>
                    <Typography variant="body2" color="gray" paragraph>
                        {jet.description?.substring(0, 80)}...
                    </Typography>
                    
                    <Box sx={{ display: 'flex', gap: 2, mb: 2, color: '#d4af37' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <SpeedIcon fontSize="small" /> 
                            <Typography variant="caption">{formatSpeed(jet.maxSpeed)}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <FlightTakeoffIcon fontSize="small" /> 
                            <Typography variant="caption">{jet.range}</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                        <Typography variant="h6" sx={{ color: '#d4af37' }}>
                            ${jet.price > 1000000 ? `${(jet.price / 1000000).toFixed(1)}M` : jet.price?.toLocaleString()}
                        </Typography>
                        <Button 
                            variant="outlined" 
                            onClick={handleOpen}
                            sx={{ borderColor: '#d4af37', color: '#d4af37', '&:hover': { borderColor: 'white', color: 'white' } }}
                        >
                            Details
                        </Button>
                    </Box>
                </CardContent>
            </Card>

            <Dialog 
                open={open} 
                onClose={handleClose} 
                maxWidth="md" 
                fullWidth
                PaperProps={{ sx: { backgroundColor: '#121212', color: 'white', borderRadius: 0 } }}
            >
                <IconButton
                    onClick={handleClose}
                    sx={{ position: 'absolute', right: 8, top: 8, color: 'white', zIndex: 1 }}
                >
                    <CloseIcon />
                </IconButton>
                
                <DialogContent sx={{ p: 0 }}>
                    <Grid container>
                        <Grid item xs={12}>
                            <img 
                                src={jet.imageUrl} 
                                alt={jet.name} 
                                style={{ width: '100%', height: '400px', objectFit: 'cover' }} 
                            />
                        </Grid>
                        
                        <Grid item xs={12} sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                                <Box>
                                    <Typography variant="h3" sx={{ fontFamily: "'Playfair Display', serif", mb: 1 }}>
                                        {jet.name}
                                    </Typography>
                                    <Typography variant="h6" sx={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: 2 }}>
                                        {jet.category}
                                    </Typography>
                                </Box>
                                <Typography variant="h4" sx={{ color: '#d4af37' }}>
                                    ${jet.price?.toLocaleString()}
                                </Typography>
                            </Box>

                            <Divider sx={{ backgroundColor: '#333', mb: 3 }} />

                            <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#ccc', mb: 4 }}>
                                {jet.description}
                            </Typography>

                            <Grid container spacing={3} sx={{ backgroundColor: '#1a1a1a', p: 3, m: 0, width: '100%' }}>
                                <Grid item xs={4} sx={{ textAlign: 'center' }}>
                                    <SpeedIcon sx={{ color: '#d4af37', fontSize: 40, mb: 1 }} />
                                    <Typography variant="subtitle2" color="gray">MAX SPEED</Typography>
                                    <Typography variant="h6">{formatSpeed(jet.maxSpeed)}</Typography>
                                </Grid>
                                <Grid item xs={4} sx={{ textAlign: 'center' }}>
                                    <FlightTakeoffIcon sx={{ color: '#d4af37', fontSize: 40, mb: 1 }} />
                                    <Typography variant="subtitle2" color="gray">MAX RANGE</Typography>
                                    <Typography variant="h6">{jet.range}</Typography>
                                </Grid>
                                <Grid item xs={4} sx={{ textAlign: 'center' }}>
                                    <EventSeatIcon sx={{ color: '#d4af37', fontSize: 40, mb: 1 }} />
                                    <Typography variant="subtitle2" color="gray">SEATING</Typography>
                                    <Typography variant="h6">{jet.seatingCapacity} Passengers</Typography>
                                </Grid>
                            </Grid>

                            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
                                <Button 
                                    variant="contained" 
                                    size="large"
                                    sx={{ 
                                        backgroundColor: '#d4af37', 
                                        color: 'black', 
                                        px: 4, 
                                        py: 2, 
                                        fontWeight: 'bold',
                                        borderRadius: 0,
                                        '&:hover': { backgroundColor: 'white' } 
                                    }}
                                    onClick={handleContactScroll}
                                >
                                    CONTACT US FOR FURTHER INFORMATION
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default JetCard;