import CssBaseline from '@mui/material/CssBaseline'
// import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '~/App.jsx'
import { Experimental_CssVarsProvider as CssVarsProvider } from '@mui/material/styles'
import theme from '~/theme.js'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// cấu hình mui dialog
import { ConfirmProvider } from 'material-ui-confirm'

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
  <CssVarsProvider theme={theme}>
    <ConfirmProvider defaultOptions={{
      'confirmationButtonProps' : { color: 'success', variant: 'outlined' },
      'cancellationButtonProps' : { color: 'warning' },
      'allowClose' : false
    }}>
      <CssBaseline />
      <App />
      <ToastContainer/>
    </ConfirmProvider>
  </CssVarsProvider>
  // </React.StrictMode>
)
