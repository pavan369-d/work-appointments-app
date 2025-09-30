
import './App.css'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import { TodoHome } from './components/todo-home'
import { UserRegister } from './components/user-register'
import { UserLogin } from './components/user-login'
import { UserDashboard } from './components/user-dashboard'
import { AddAppointments } from './components/add-appointment'
import { EditAppointment } from './components/edit-appointment'
import { DeleteAppointment } from './components/delete-appointment'
import { useEffect } from 'react'

import {useUserContext} from "./context/user-context"

function App() {

  const naviage = useNavigate();
  const {state} = useUserContext();

  useEffect(()=>{
    if(state.userId){
      naviage("/user-dashboard");
    }
  },[state.userId])

  return (
    <>
    
          <header className='text-center'>
           
          </header>
          <Routes>
              <Route path='/' element={<TodoHome/>} />
              <Route path='/user-register' element={<UserRegister/>} />
              <Route path='/user-login' element={<UserLogin/>}/>
              <Route path='/user-dashboard' element={<UserDashboard/>} />
              <Route path='/add-appointment' element={<AddAppointments/>}/>
              <Route path='/edit-appointment' element={<EditAppointment/>} />
              <Route path='/delete-appointment' element={<DeleteAppointment/>}/>
          
          </Routes>
     
    </>
  )
}

export default App
