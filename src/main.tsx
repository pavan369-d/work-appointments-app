import {  StrictMode   } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {UserContextProvider} from "./context/user-context"

import "../node_modules/bootstrap/dist/css/bootstrap.css"
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css"
import { BrowserRouter } from 'react-router-dom'





createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <UserContextProvider>

    <App />
    </UserContextProvider>
    
    </BrowserRouter>
   
  </StrictMode>,
)
