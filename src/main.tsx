import {  StrictMode   } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {UserContextProvider} from "./context/user-context"

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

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
