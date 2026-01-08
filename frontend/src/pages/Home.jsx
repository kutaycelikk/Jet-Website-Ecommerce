import React, { useEffect, useState } from 'react';
import { Container, Grid, Typography, Box, CircularProgress, Alert } from '@mui/material';
import axios from 'axios';
import Hero from '../components/Hero';
import JetCard from '../components/JetCard';
import Contact from '../components/Contact';

const Home = () => {
    const [jets, setJets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:8080/api/jets')
            .then(response => {
                setJets(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching data:", err);
                setError("Failed to load jets. Ensure backend is running.");
                setLoading(false);
            });
    }, []);

    return (
        <Box sx={{ bgcolor: '#000', minHeight: '100vh' }}>
            <Hero />
            
            <Container id="jet-collection-section" maxWidth="xl" sx={{ py: 8 }}>
                {loading && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                        <CircularProgress sx={{ color: '#d4af37' }} />
                    </Box>
                )}

                {error && (
                    <Alert severity="error" sx={{ mb: 4, bgcolor: '#1a1a1a', color: '#f44336' }}>
                        {error}
                    </Alert>
                )}

                {!loading && !error && (
                    Object.entries(
                        jets.reduce((acc, jet) => {
                            const cat = jet.category || 'Uncategorized';
                            if (!acc[cat]) acc[cat] = [];
                            acc[cat].push(jet);
                            return acc;
                        }, {})
                    ).map(([category, categoryJets]) => (
                        <Box key={category} sx={{ mb: 8 }}>
                            <Typography
                                variant="h3"
                                gutterBottom
                                sx={{
                                    mb: 4,
                                    borderLeft: '4px solid #d4af37',
                                    pl: 2,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    fontFamily: "'Playfair Display', serif",
                                    fontSize: { xs: '1.8rem', md: '2.5rem' },
                                    color: 'white'
                                }}
                            >
                                {category}
                            </Typography>
                            <Grid container spacing={4}>
                                {categoryJets.map((jet) => (
                                    <Grid item key={jet.id} xs={12} sm={6} md={4} lg={3}>
                                        <JetCard jet={jet} />
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    ))
                )}
            </Container>

            <Contact />
        </Box>
    );
};

export default Home;