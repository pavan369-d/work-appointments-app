
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { TodoHome } from './components/todo-home'
import { UserRegister } from './components/user-register'
import { UserLogin } from './components/user-login'
import { UserDashboard } from './components/user-dashboard'
import { AddAppointments } from './components/add-appointment'
import { EditAppointment } from './components/edit-appointment'
import { DeleteAppointment } from './components/delete-appointment'

function App() {


  return (
    <>
      <BrowserRouter>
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
      </BrowserRouter>
    </>
  )
}

export default App
