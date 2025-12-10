import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppContextProvider } from './context/AppContext.jsx'
import PageTransitionAnimation from './components/PageTransitionAnimation.jsx'
import TestingPage from './pages/TestingPage.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <BrowserRouter>
    <AppContextProvider>
      {/* <TestingPage> */}
        <App />
      {/* </TestingPage> */}
    </AppContextProvider>
  </BrowserRouter>
  // {/* </StrictMode>, */}
)
