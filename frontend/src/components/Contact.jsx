import React from 'react';
import { Box, Container, Typography, Grid, Link, Divider } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';

const Contact = () => {
    return (
        <Box id="contact-section" sx={{ bgcolor: '#121212', color: 'white', py: 10, borderTop: '1px solid #333' }}>
            <Container maxWidth="lg">
                <Typography variant="h2" sx={{ 
                    fontFamily: "'Playfair Display', serif", 
                    textAlign: 'center', 
                    mb: 2,
                    color: '#d4af37'
                }}>
                    CONTACT US
                </Typography>
                <Typography variant="body1" sx={{ textAlign: 'center', mb: 8, opacity: 0.7, letterSpacing: 2 }}>
                    REACH OUT FOR EXCLUSIVE CHARTER INQUIRIES
                </Typography>

                <Grid container spacing={6} justifyContent="center">
                    {/* E-posta Bölümü */}
                    <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
                        <EmailIcon sx={{ fontSize: 40, color: '#d4af37', mb: 2 }} />
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>EMAIL</Typography>
                        <Link 
                            href="mailto:kutaycelik@stu.topkapi.edu.tr" 
                            sx={{ color: '#d4af37', textDecoration: 'none', fontSize: '1.1rem', '&:hover': { color: 'white' } }}
                        >
                            kutaycelik@stu.topkapi.edu.tr
                        </Link>
                    </Grid>

                    {/* Adres Bölümü (Örnek) */}
                    <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
                        <LocationOnIcon sx={{ fontSize: 40, color: '#d4af37', mb: 2 }} />
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>LOCATION</Typography>
                        <Typography variant="body1" sx={{ opacity: 0.8 }}>
                            Istanbul Topkapi University<br />Istanbul, Turkey
                        </Typography>
                    </Grid>

                    {/* Telefon Bölümü (Örnek) */}
                    <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
                        <PhoneIcon sx={{ fontSize: 40, color: '#d4af37', mb: 2 }} />
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>PHONE</Typography>
                        <Typography variant="body1" sx={{ opacity: 0.8 }}>
                            +90 (212) 000 00 00
                        </Typography>
                    </Grid>
                </Grid>

                <Divider sx={{ bgcolor: '#333', mt: 8, mb: 4 }} />
                <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', opacity: 0.5 }}>
                    © 2026 JETSTREAM PREMIUM SERVICES. ALL RIGHTS RESERVED.
                </Typography>
            </Container>
        </Box>
    );
};

export default Contact;