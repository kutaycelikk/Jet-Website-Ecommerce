import React from 'react';
import { Box, Container, Typography, Link, Grid } from '@mui/material';

const Footer = () => {
    return (
        <Box component="footer" sx={{ bgcolor: 'background.paper', py: 6, mt: 8, borderTop: '1px solid #333' }}>
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    <Grid item xs={12} md={4}>
                        <Typography variant="h6" color="primary" gutterBottom>
                            JETSTREAM
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            The premier marketplace for luxury private jets.
                            Connecting you with the sky in style.
                        </Typography>
                    </Grid>
                    <Grid item xs={6} md={4}>
                        <Typography variant="h6" gutterBottom>
                            Links
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Link href="#" color="inherit">Catalog</Link>
                            <Link href="#" color="inherit">About Us</Link>
                        </Box>
                    </Grid>
                    <Grid item xs={6} md={4}>
                        <Typography variant="body2" color="text.secondary" align="right">
                            © 2026 JetStream Inc.
                            <br />
                            Web Design Final Project
                        </Typography>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Footer;
