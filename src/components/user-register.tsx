import { useFormik } from "formik";
import * as yup from "yup";

export function UserRegister() {

    const formik = useFormik({
        initialValues:{
            user_id:"",
            user_name:"",
            password:"",
            confirm_password:"",
            email:""
        }
        ,
        validationSchema:yup.object({
            user_id: yup.string()
            .required("user id required")
            .matches(/^[a-zA-z0-9_]+$/,"User ID can only contain letters, numbers and underscore ")
       ,
       user_name:yup.string()
       .required("User Name is required")
       .min(3,"User name must be at least 3 characters long")
       .max(20,"User name must not exceed 20 characters")
       , 
       email:yup.string()
       .required("Email is required")
       .email("Invalid email format")
       ,
       password:yup.string()
       .required("Password is required")
       .min(6,"Password must be atleast 6 characters long")
       .matches(/[A-Z]/,"Password must contain at least one uppercase letter")
       .matches(/[a-z]/,"Password must contain at least one lowercase letter")
       .matches(/[0-9]/,"Password must contain at least one number")
       .matches(/[@$!%*?&]/,"Password must contain at least one special character")
       ,
       confirm_password:yup.string()
       .required("Please confirm your password")
       .oneOf([yup.ref("password")],"Password must match"),
        }
    )
        ,
        onSubmit:(user)=>{
          console.log(user);
        }
        
    })



  return (
    <div className="w-50   mx-auto">
        <h2>User Register</h2>
      <form className="" onSubmit={formik.handleSubmit}>
       <dl>
        <dt>User ID</dt>
        <dd><input 
        type="text"
         name="user_id"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.user_id}
          className="form-control" /></dd>
         <dd className="text-danger">{formik.errors.user_id}</dd>
         <dt>User Name</dt>
         <dd ><input
          type="text"
           name="user_name"
            onChange={formik.handleChange} 
            onBlur={formik.handleBlur}
            value={formik.values.user_name}
            className="form-control"/></dd>
         <dd className="text-danger">{formik.errors.user_name}</dd>
         <dt>Password</dt>
         <dd><input 
         type="password"
          name="password"
           onChange={formik.handleChange}
           onBlur={formik.handleBlur}
           value={formik.values.password}
            className="form-control"/></dd>
         <dd className="text-danger">{formik.errors.password}</dd>
         <dt>Confirm Password</dt>
         <dd><input 
         type="password"
          name="confirm_password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.confirm_password}
            className="form-control"/></dd>
         <dd className="text-danger">{formik.errors.confirm_password}</dd>
         <dt>Email</dt>
         <dd><input 
         type="email"
          name="email"
           onChange={formik.handleChange}
           onBlur={formik.handleBlur}
           value={formik.values.email}
            className="form-control" /></dd>
       <dd className="text-danger">{formik.errors.email}</dd>
       </dl>
      <button type="submit" className="btn btn-warning">Submit</button>
      </form>
    </div>
  );
}
