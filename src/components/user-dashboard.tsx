import {  Link, useNavigate } from "react-router-dom"
import {useUserContext} from "../context/user-context"
import { useEffect, useState } from "react";
import type { AppointmentContract } from "../contracts/appointment-contract";
export function UserDashboard(){
  const navigate = useNavigate();
  const {state,dispatch} = useUserContext(); 
  const [appointments,setAppointments] = useState<AppointmentContract[]>([]);


  // Redirect if user not logged in
  useEffect(()=>{
    if(!state.userId){
      navigate("/user-login");
    }
  },[state.userId,navigate])

  useEffect(()=>{
    if(state.userId){
      fetchAppointment();
    }
  },[state.userId])

  async function fetchAppointment(){
    try{
      const res = await fetch(`http://127.0.0.1:3000/appointments/${state.userId}`);
      const data = await res.json();
      setAppointments(data||[]);
    }catch(err){
      console.error("Failed to load appointments:",err);
    }
  }


  function handleLogout(){
    
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if(!confirmLogout) return;

    dispatch({type:"Logout"});
    localStorage.removeItem("userId");
    navigate("/user-login");
  }

 async function handleDelete(id){
  const confirmDelete = window.confirm("Are you sure you want to delete this appointment");
  if(confirmDelete) return;

  try{
    const res = await fetch(`http://127.0.0.1:3000/appointments/${id}`,{method:"DELETE"});
    const data = await res.json();

    if(!data.error){
      setAppointments(appointments.filter(appt=>appt._id!==id))
    }
  }catch(err){
    console.error("Delete failed:",err);
  }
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
          <Link to="/add-appointment" className="btn btn-primary">
            <i className="bi bi-plus-circle"></i> Add Appointment
          </Link>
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
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(appt=>(
                  <tr key={appt._id}>
                    <td>{appt.title}</td>
                    <td>{appt.date}</td>
                    <td>{appt.title}</td>
                    <td>
                      <Link to={`/edit-appointment?id=${appt._id}`} className="btn btn-sm btn-outline-secondary me-2">
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button onClick={()=>handleDelete(appt._id)} className="btn btn-sm btn-outline-danger">
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>)}

      </div>
    </div>
  )   
}