import { useFormik } from "formik"
import * as yup from "yup";
export function DeleteAppointment({onUpdated}){
    const formik = useFormik({
        initialValues:{
            userid:"",
            
        },
        validationSchema: yup.object({
            userid:yup.string().required("User Id is required"),
        }),
        onSubmit: (user)=>{
            console.log(user);
            handleDelete(user.userid);
           
        }
    })

    async function handleDelete(id:string|undefined){
         const confirmDelete = window.confirm("Are you sure you want to delete this appointment");
  
        if(!confirmDelete) return;
         try{
    const res = await fetch(`http://127.0.0.1:3000/delete-appointment/${id}`,{method:"DELETE"});
    const data = await res.json();

    console.log("Delete response: ",data);
    onUpdated?.()
  }catch(err){
    console.error("Delete failed:",err);
  }
 
 }
    
    return(
        <div className="modal fade" id="deleteAppointment">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
        <button className="btn btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        <div className="continer-fluid">
            <form onSubmit={formik.handleSubmit}>
                <dt>User Id</dt>
                <dd><input 
                type="text"
                 placeholder="user Id"
                  name="userid"
                  className="form-control"
                  value={formik.values.userid}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}

                /></dd>
                <dd className="text-danger">{formik.touched.userid && formik.errors.userid}</dd>
               
                <button type="submit" className="btn btn-danger">Delete</button>
            </form>
        </div>
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-primary" data-bs-dismiss="modal">close</button>
                    </div>
                </div>
            </div>
        </div>
    )
}