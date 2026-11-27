import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { store } from './app/store';
import App from './App';
import './styles.css';

const theme = createTheme({ palette: { mode: 'light', primary: { main: '#465fff' }, background: { default: '#f7f8fc' }, success: { main: '#12b76a' } }, typography: { fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', button: { textTransform: 'none', fontWeight: 600 } }, shape: { borderRadius: 12 } });
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><Provider store={store}><BrowserRouter><ThemeProvider theme={theme}><CssBaseline /><App /></ThemeProvider></BrowserRouter></Provider></React.StrictMode>
);
