import { useFormik } from "formik";
import * as yup from "yup";

import type { UserContract } from "../contracts/user-contract";
import { Link, useNavigate } from "react-router-dom";

export function UserRegister() {

  const navigate = useNavigate();

    const formik = useFormik<UserContract>({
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
            .matches(/^[a-zA-Z0-9_]+$/, "User ID can only contain letters, numbers and underscore")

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
        onSubmit:(user:UserContract)=>{
          console.log(JSON.stringify(user)," - is submited to server");
          registerUser(user);

        }
        
    })

   async function registerUser(user:UserContract){
          try{
            const response = await fetch('http://127.0.0.1:3000/register-user',{
              method:"POST",
              headers:{"Content-Type":"application/json"},
              body:JSON.stringify(user)
            });
            const userdata =await response.json();
           
            

            if(userdata.error){
              throw new Error(userdata.error);

            }else{
              navigate("/user-login");

            }
            
          }catch(err:any){
                alert(err)
            console.error(err);
           
          }
    }



  return (
    <div className="w-50   mx-auto">
        <h2>User Register</h2>
      <form className="" onSubmit={formik.handleSubmit}>
       <dl>
        <dt>User ID</dt>
        <dd><input 
        type="text"
         name="user_id"
         placeholder="Ex:gon_hunter,gon_12.."
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.user_id}
          className="form-control" /></dd>
         <dd className="text-danger">{formik.touched.user_id&&formik.errors.user_id}</dd>
         <dt>User Name</dt>
         <dd ><input
          type="text"
           name="user_name"
           placeholder="Ex:Gon Frecs, Killua Zoldyc.."
            onChange={formik.handleChange} 
            onBlur={formik.handleBlur}
            value={formik.values.user_name}
            className="form-control"/></dd>
         <dd className="text-danger">{formik.touched.user_name&&formik.errors.user_name}</dd>
         <dt>Password</dt>
         <dd><input 
         type="password"
          name="password"
           onChange={formik.handleChange}
           onBlur={formik.handleBlur}
           value={formik.values.password}
            className="form-control"/></dd>
         <dd className="text-danger">{formik.touched.password&&formik.errors.password}</dd>
         <dt>Confirm Password</dt>
         <dd><input 
         type="password"
          name="confirm_password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.confirm_password}
            className="form-control"/></dd>
         <dd className="text-danger">{formik.touched.confirm_password&&formik.errors.confirm_password}</dd>
         <dt>Email</dt>
         <dd><input 
         type="email"
          name="email"
          placeholder="Ex:gon@gmail.com.."
           onChange={formik.handleChange}
           onBlur={formik.handleBlur}
           value={formik.values.email}
            className="form-control" /></dd>
       <dd className="text-danger">{formik.touched.email&&formik.errors.email}</dd>
       </dl>
      <button type="submit" className="btn btn-warning">Submit</button>
      </form>
      <Link to="/user-login">Already registered!</Link>
    </div>
  );
}
