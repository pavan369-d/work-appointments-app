import { useFormik } from "formik"
import * as yup from "yup"
import type { AppointmentContract } from "../contracts/appointment-contract";

export function EditAppointment({selectedUpdate,onUpdated}){
    const formik = useFormik<AppointmentContract>({
        initialValues:{
            title:selectedUpdate?.title||"",
            description:selectedUpdate?.description||"",
              date:selectedUpdate?.date||"",
              time:selectedUpdate?.time||"",
              duration:selectedUpdate?.duration||"",
              appointment_id:selectedUpdate?.appointment_id||"",
             user_id:selectedUpdate?.user_id||"",
        },
        enableReinitialize:true
        ,
        validationSchema:yup.object({
            title:yup.string().required("Title is required"),
            description:yup.string().required("Description is required"),
            date:yup.string().required("Date is required"),
            time:yup.string().required("Time is required"),
            duration:yup.string().required("Duration is required"),
            appointment_id:yup.string().required("Appointment Id is required"),
            user_id:yup.string().required("User Id is required")
        }),
        onSubmit:(updatedAppintment:AppointmentContract)=>{
            console.log(updatedAppintment);
            editAppointment(updatedAppintment)
            
        }
    })

    async function editAppointment(appt:AppointmentContract) {
        try{
            const response = await fetch(`http://127.0.0.1:3000/edit-appointment/${appt.user_id}`,{
                method:"PUT",
                headers:{"content-type":"application/json"},
                body:JSON.stringify(appt)

            })
            const data = await response.json();
            console.log("Edit done",data);
            onUpdated?.();

        }catch(err){
            console.error("Error updating appointment ",err);
        }
        
    }
    return(
       <div className="modal fade" id="editAppointment">
        <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                    <button className="btn btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <form onSubmit={formik.handleSubmit}>
                        <dt>Title</dt>
                        <dd>
                            <input 
                            type="text"
                            placeholder="Gon Frecs"
                            name="title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="form-control"
                            />
                        </dd>
                        <dd className="text-danger">{formik.touched.title && formik.errors.title}</dd>
                         <dt>Description</dt>
                        <dd>
                            <input 
                            type="text"
                            name="description"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                           className="form-control"
                           />
                        </dd>
                        <dd className="text-danger">{formik.touched.description && formik.errors.description}</dd>
                            <dt>Date</dt>

                        <dd>
                            <input 
                            type="date"
                            name="date"
                            value={formik.values.date}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                         className="form-control"
                         />
                        </dd>
                        <dd className="text-danger">{formik.touched.date && formik.errors.date}</dd>
                         <dt>Time</dt>

                        <dd>
                            <input 
                            type="time"
                            name="time"
                            value={formik.values.time}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          className="form-control"
                          />
                        </dd>
                        <dd className="text-danger">{formik.touched.time && formik.errors.time}</dd>
    <dt>Duration</dt>

                        <dd>
                            <input 
                            type="text"
                            name="duration"
                            value={formik.values.duration}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                         className="form-control"
                         />
                        </dd>
                        <dd className="text-danger">{formik.touched.duration && formik.errors.duration}</dd>               
                     <dt>Appointment Id</dt>

                        <dd>
                            <input 
                            type="number"
                            name="appointment_id"
                            value={formik.values.appointment_id}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="form-control"
                            />
                        </dd>
                        <dd className="text-danger">{formik.touched.appointment_id && formik.errors.appointment_id}</dd>
                    <dt>User ID</dt>

                        <dd>
                            <input 
                            type="text"
                            name="user_id"
                            value={formik.values.user_id}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="form-control"
                            />
                        </dd>
                        <dd className="text-danger">{formik.touched.user_id && formik.errors.user_id}</dd>
                        <button type="submit" className="btn btn-warning">Submit</button>
                    </form>
                </div>
                <div className="modal-footer">
                    <button className="btn btn-secondary" data-bs-dismiss="modal">close</button>
                </div>
            </div>
        </div>
       </div>
    )
}