import React from 'react';
import { Box, Container, Typography, Grid, Divider } from '@mui/material';

const About = () => {
    return (
        <Box sx={{ bgcolor: '#000', color: 'white', minHeight: '100vh', py: 10 }}>
            <Container maxWidth="lg">
                <Typography variant="h2" sx={{ 
                    fontFamily: "'Playfair Display', serif", 
                    textAlign: 'center', mb: 2, color: '#d4af37' 
                }}>
                    OUR LEGACY
                </Typography>
                <Typography variant="body1" sx={{ textAlign: 'center', mb: 8, opacity: 0.7, letterSpacing: 4 }}>
                    THREE DECADES OF UNCOMPROMISED EXCELLENCE
                </Typography>

                <Grid container spacing={6} alignItems="center">
                    {/* left image */}
                    <Grid item xs={12} md={4}>
                        <Box sx={{ 
                            height: '500px', 
                            backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/3/3f/Gulfstream_GVII-G500_interior.jpg")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            border: '1px solid #d4af37',
                            p: 1
                        }}>
                            <Box sx={{ border: '1px solid #d4af37', height: '100%', width: '100%' }} />
                        </Box>
                    </Grid>

                    {/* text area */}
                    <Grid item xs={12} md={4}>
                        <Box sx={{ textAlign: 'center', px: 2 }}>
                            <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", mb: 3, color: '#d4af37' }}>
                                30 Years of Heritage
                            </Typography>
                            <Typography variant="body1" sx={{ lineHeight: 2, opacity: 0.9, textAlign: 'justify', mb: 3 }}>
                                Founded in 1996, JetStream has established itself as the global authority in private aviation. With over three decades of unparalleled experience, we have navigated the complexities of the skies to provide our elite clientele with seamless solutions.
                            </Typography>
                            <Divider sx={{ bgcolor: '#d4af37', my: 4, width: '50%', mx: 'auto' }} />
                            <Typography variant="body1" sx={{ lineHeight: 2, opacity: 0.9, textAlign: 'justify' }}>
                                From bespoke charter services and international acquisitions to the expert management of pre-owned assets, our vast network of global contacts ensures that your journey—whether in the air or during a transaction—is executed with absolute precision and discretion.
                            </Typography>
                        </Box>
                    </Grid>

                    {/* right image */}
                    <Grid item xs={12} md={4}>
                        <Box sx={{ 
                            height: '500px', 
                            backgroundImage: 'url("https://images.unsplash.com/photo-1520437358207-323b43b50729?q=80&w=1000")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            border: '1px solid #d4af37',
                            p: 1
                        }}>
                            <Box sx={{ border: '1px solid #d4af37', height: '100%', width: '100%' }} />
                        </Box>
                    </Grid>
                </Grid>

                <Box sx={{ mt: 10, textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ fontStyle: 'italic', color: '#d4af37', opacity: 0.8 }}>
                        "Elevating the standards of private aviation since 1996."
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default About;