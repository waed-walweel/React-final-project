import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App'
import useThemeStore from './store/useThemeStore'
import { getTheme } from './theme' 
import { useLanguageStore } from './store/useLanguageStore'

const queryClient = new QueryClient()

function Root() {
  const mode = useThemeStore((state) => state.mode)
  const language = useLanguageStore((state) => state.language)

  return (
    <ThemeProvider theme={getTheme(mode)}>
      <CssBaseline />
      <App />
    </ThemeProvider> 
    
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  </QueryClientProvider>
)
