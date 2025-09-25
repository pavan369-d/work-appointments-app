import { useFormik } from "formik"
import * as yup from "yup"

export function UserLogin(){
    const formik = useFormik({
        initialValues:{
            user_id:"",
            password:""
        },
        validationSchema:yup.object({
            user_id:yup.string().required("User ID is required")
            .matches(/^[A-Za-z0-9]+$/,"User ID can only contain letters, numbers and underscore")
            ,
            password:yup.string().required("Password is required")
            
        })
        ,onSubmit:(user)=>{
            console.log(user)
        }
    })
    return(
        <div>
            <h2>User Login</h2>
            <form onSubmit={formik.handleSubmit}>
               <dl>
                <dt>User ID</dt>
                <dd><input 
                name="user_id"
                type="text"
                className="form-control"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.user_id} /></dd>
                <dd className="text-danger"></dd>
                 <dt>Password</dt>
                <dd><input 
                name="password"
                type="password"
                className="form-control"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                /></dd>

                <dd className="text-danger"></dd>
               </dl>
               <button type="submit" className="btn btn-warning">Login</button>
            </form>
        </div>
    )
}