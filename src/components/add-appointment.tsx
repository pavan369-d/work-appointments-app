
import { useFormik } from "formik"
import * as yup from "yup";
import type { AppointmentContract } from "../contracts/appointment-contract"

export function AddAppointments({onUpdated}){
  
 

  const formik = useFormik<AppointmentContract>({
          initialValues:{
             
            title:"",
            description:"",
            date:"",
              time:"",
              duration:"",
              appointment_id:"",
             user_id:"",
             
          },
          validationSchema:yup.object({
            title:yup.string().min(3,"Title must be at least 3 characters").required("Title is required"),
            description:yup.string().min(10,"Description must be at least 10 characters").required("Description is required"),
            date:yup.string().required("Date is required"),
            time:yup.string().required("Time is required"),
            duration:yup.string().required("Duration is required"),
            appointment_id:yup.number().required("Appointment ID is required"),
            user_id: yup.string().required(),
          })
          ,onSubmit:(values:AppointmentContract)=>{
              console.log("Form submitted",values);
              handleAddAppointment(values);
          }
      })

      //  API call to backend
  async function handleAddAppointment(values: AppointmentContract) {
    try {
      const response = await fetch("http://127.0.0.1:3000/add-appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      console.log("Server Response:", data);
      alert("Appointment added successfully ");
      onUpdated();
    } catch (error) {
      console.error("Error adding appointment:", error);
      alert("Failed to add appointment ");
    }
  }
  return (
     <div className="modal fade" id="appointment">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
             <h2>Add Appointment</h2>
             <button className="btn btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div className="modal-body">
            <div className="container mt-4 text-start">
     
      <form onSubmit={formik.handleSubmit}>
        <dl>
          <dt>Title</dt>
          <dd>
            <input
              type="text"
              name="title"
              className="form-control"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </dd>
          <dd className="text-danger">
            {formik.touched.title && formik.errors.title}
          </dd>

          <dt className="mt-3">Description</dt>
          <dd>
            <textarea
              name="description"
              className="form-control"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </dd>
          <dd className="text-danger">
            {formik.touched.description && formik.errors.description}
          </dd>

          <dt className="mt-3">Date</dt>
          <dd>
            <input
              type="date"
              name="date"
              className="form-control"
              value={formik.values.date}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </dd>
          <dt>Time</dt>
          <dd><input
           type="time"
             
              name="time"
              className="form-control"
              value={formik.values.time}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}/></dd>
          <dd></dd>
          <dd className="text-danger">
            {formik.touched.time && formik.errors.time}
          </dd>
          <dt>Duration</dt>
          <dd><input 
          type="text"
          name="duration"
          placeholder="Enter duration in minutes.."
           className="form-control"
           value={formik.values.duration}
           onChange={formik.handleChange}
           onBlur={formik.handleBlur}/></dd>
           <dd className="text-danger">{formik.touched.duration && formik.errors.duration}</dd>

          <dt className="mt-3">Appointment ID</dt>
          <dd>
            <input
              type="number"
              name="appointment_id"
              className="form-control"
              value={formik.values.appointment_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </dd>
          <dd className="text-danger">
            {formik.touched.appointment_id && formik.errors.appointment_id}
          </dd>

          <dt className="mt-3">User ID</dt>
          <dd>
            <input
              type="text"
              name="user_id"
              className="form-control"
              value={formik.values.user_id}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </dd>
          <dd className="text-danger">
            {formik.touched.user_id && formik.errors.user_id}
          </dd>
        </dl>

        <button type="submit" className="btn btn-primary">
          Add Appointment
        </button>
      </form>
    </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
     </div>
  );
}