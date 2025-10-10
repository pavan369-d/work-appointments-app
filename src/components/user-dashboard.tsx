import {  Link, useNavigate } from "react-router-dom"
import {Modal} from "bootstrap"
import {useUserContext} from "../context/user-context"
import { useEffect, useState } from "react";

import type { AppointmentContract } from "../contracts/appointment-contract";
import { AddAppointments } from "./add-appointment";
import { DeleteAppointment } from "./delete-appointment";
import { EditAppointment } from "./edit-appointment";


export function UserDashboard(){
  const navigate = useNavigate();
  const {state,dispatch} = useUserContext(); 
  const [appointments,setAppointments] = useState<AppointmentContract[]>([]);
  const [selectupdated,setSelectUpdated] = useState<AppointmentContract>();

  // Redirect if user not logged in
  useEffect(()=>{
    if(!state.userId){
      navigate("/user-login");
    }
  },[state.userId,navigate])

  useEffect(()=>{
    if(state.userId){
      fetchAppointment();
      console.log(state.userId);
    }
  },[state.userId])

  async function fetchAppointment(){
    try{
      console.log(state.userId);
      const res = await fetch(`http://127.0.0.1:3000/appointments/${state.userId}`);
      const data = await res.json();
      console.log('Fetched',data);
      setAppointments(data||[]);
    }catch(err){
      console.error("Failed to load appointments:",err);
    }
  }

  useEffect(()=>{
    console.log(appointments)
  },[appointments])


  function handleLogout(){
    
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if(!confirmLogout) return;

    dispatch({type:"Logout"});
    localStorage.removeItem("userId");
    navigate("/user-login");
  }



 

   return(
    <div>
      <h2>User Dashboard</h2>
      <div className="container mt-4">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Welcome, {state.userId}</h2>
      <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
        </div>

        {/* Add Appointment */}
        <div className="text-end mb-3">
         <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#appointment">
          <i className="bi bi-plus-circle"></i> Add Appointment
         </button>
         <AddAppointments onUpdated={fetchAppointment}/>
        </div>

        {/* Appointment Table */}
        {appointments.length===0 ? (
          <div className="alert alert-info text-center">
            No appointments found. Click <strong>Add Appointment</strong> to get started.
          </div>
        ):(<div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead className="table-light">
                <tr>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Duration</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(appt=>(
                  <tr key={appt._id}>
                    <td>{appt.title}</td>
                    <td>{appt.date}</td>
                    <td>{appt.time}</td>
                    <td>{appt.duration} min</td>
                    <td>
                     <button 
                     className="btn btn-warning"
                     data-bs-toggle="modal"
                     data-bs-target="#editAppointment"
                     onClick={()=>setSelectUpdated(appt)}
                    > 
                      Edit
                     </button>
                     
                      
                      
                     <button data-bs-target="#deleteAppointment" data-bs-toggle="modal" className="ms-1 btn btn-danger">Delete</button>
                      <DeleteAppointment   onUpdated={fetchAppointment} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <EditAppointment
        selectedUpdate={selectupdated || {}}
        onUpdated={fetchAppointment} // refresh after edit
      />
        </div>)}

      </div>
    </div>
  )   
}