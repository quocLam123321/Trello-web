import GlobalStyles from '@mui/material/GlobalStyles'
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

// redux
import { Provider } from 'react-redux'
import { store } from '~/redux/store'

// cấu hình react router DOM với BrowserRouter
import { BrowserRouter } from 'react-router-dom'

// redux persist
import { PersistGate } from 'redux-persist/integration/react'
import { persistStore } from 'redux-persist'
const persistor = persistStore(store)

// kĩ thuật inject store
import { injectStore } from './utils/authorizeAxios'
injectStore(store)

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter
    basename='/'
    future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }}
  >
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <CssVarsProvider theme={theme}>
          <ConfirmProvider defaultOptions={{
            'confirmationButtonProps' : { color: 'success', variant: 'outlined' },
            'cancellationButtonProps' : { color: 'warning' },
            'allowClose' : false
          }}>
            <GlobalStyles styles={{ a: { textDecoration: 'none' } }} />
            <CssBaseline />
            <App />
            <ToastContainer/>
          </ConfirmProvider>
        </CssVarsProvider>
      </PersistGate>
    </Provider>
  </BrowserRouter>
)
