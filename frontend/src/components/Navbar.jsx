import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleScroll = (elementId) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(elementId);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(elementId);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'rgba(0,0,0,0.9)', borderBottom: '1px solid #333' }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <FlightTakeoffIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: '#d4af37' }} />
                    <Typography
                        variant="h6"
                        noWrap
                        component={RouterLink}
                        to="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: '"Playfair Display", serif',
                            fontWeight: 700,
                            letterSpacing: '.2rem',
                            color: 'white',
                            textDecoration: 'none',
                            flexGrow: 1,
                        }}
                    >
                        JETSTREAM
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button 
                            component={RouterLink} 
                            to="/" 
                            sx={{ color: 'white', '&:hover': { color: '#d4af37' } }}
                        >
                            Home
                        </Button>
                        
                        <Button 
                            onClick={() => handleScroll('jet-collection-section')}
                            sx={{ color: 'white', '&:hover': { color: '#d4af37' } }}
                        >
                            Catalog
                        </Button>
                        
                        <Button 
                            component={RouterLink} 
                            to="/about"
                            sx={{ color: 'white', '&:hover': { color: '#d4af37' } }}
                        >
                            About
                        </Button>
                        
                        <Button 
                            onClick={() => handleScroll('contact-section')}
                            sx={{ color: 'white', '&:hover': { color: '#d4af37' } }}
                        >
                            Contact
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Navbar;