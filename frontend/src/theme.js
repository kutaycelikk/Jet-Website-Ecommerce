import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#d4af37', // Gold
            contrastText: '#000',
        },
        secondary: {
            main: '#90a4ae', // Blue Grey
        },
        background: {
            default: '#0a0a0a', // Almost Black
            paper: '#1a1a1a',   // Dark Grey
        },
        text: {
            primary: '#ffffff',
            secondary: '#b0bec5',
        },
    },
    typography: {
        fontFamily: '"Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 700,
            fontSize: '3.5rem',
        },
        h2: {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 600,
            fontSize: '2.5rem',
        },
        h3: {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 600,
        },
        h4: {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 500,
        },
        h5: {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 500,
        },
        h6: {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 500,
        },
        button: {
            fontWeight: 600,
            textTransform: 'none', // Modern feel
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 0, // Sharp edges for luxury feel
                    padding: '10px 20px',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 0,
                    backgroundColor: '#1a1a1a',
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: 'rgba(10, 10, 10, 0.8)', // Glassmorphism base
                    backdropFilter: 'blur(10px)',
                },
            },
        },
    },
});

export default theme;
