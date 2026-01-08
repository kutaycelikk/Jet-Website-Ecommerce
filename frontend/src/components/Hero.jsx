import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';

const Hero = () => {
    // JavaScript Smooth Scroll Fonksiyonu
    const handleExploreClick = () => {
        const target = document.getElementById('jet-collection-section');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <Box
            sx={{
                height: '90vh', // Görseldeki gibi geniş durması için
                display: 'flex',
                alignItems: 'center',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2000")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white',
                textAlign: 'center'
            }}
        >
            <Container maxWidth="md">
                <Typography 
                    variant="h1" 
                    sx={{ 
                        fontWeight: 700, 
                        mb: 2, 
                        fontFamily: "'Playfair Display', serif",
                        fontSize: { xs: '2.5rem', md: '4.5rem' } 
                    }}
                >
                    Elevate Your Journey
                </Typography>
                <Typography 
                    variant="h5" 
                    sx={{ mb: 5, opacity: 0.8, fontWeight: 300, letterSpacing: '0.05em' }}
                >
                    Experience the pinnacle of luxury and performance with our exclusive collection of private jets.
                </Typography>
                
                <Button
                    variant="contained"
                    size="large"
                    onClick={handleExploreClick} // Fonksiyonu buraya bağladık
                    sx={{
                        backgroundColor: '#d4af37',
                        color: 'black',
                        px: 6,
                        py: 2,
                        borderRadius: '0px', // Görseldeki gibi keskin köşeler
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        '&:hover': {
                            backgroundColor: '#b8962e',
                        }
                    }}
                >
                    Explore Collection
                </Button>
            </Container>
        </Box>
    );
};

export default Hero;