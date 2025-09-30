import { useFormik } from "formik"
import * as yup from "yup"

import type { UserLoginContract } from "../contracts/user-contract" 
import { Link, useNavigate } from "react-router-dom"
import {useUserContext} from "../context/user-context"

export function UserLogin(){
    const {dispatch} = useUserContext()
    const navigate = useNavigate();
    const formik = useFormik<UserLoginContract>({
        initialValues:{
            user_id:"",
            password:""
        },
        validationSchema:yup.object({
            user_id:yup.string().required("User ID is required")
            .matches(/^[A-Za-z0-9_]+$/,"User ID can only contain letters, numbers and underscore")
            ,
            password:yup.string().required("Password is required")
            
        })
        ,onSubmit:(user)=>{
            console.log(user)
            getUserLogin(user)
        }
    })

    async function getUserLogin(user:UserLoginContract){
        try{
            const response = await fetch(`http://127.0.0.1:3000/users/login`,{
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(user)
            });
            const data = await response.json();
            console.log(data);

            if(!data.error){
               if(data.user){
                 alert(data.message);
                navigate("/user-dashboard")
                console.log(data.user);
                localStorage.setItem("userId",JSON.stringify(data.user.user_id));
                dispatch({type:"Login",payload:data.user.user_id})
               }

            }else{
                throw new Error(data.error);
            }
            
        }catch(err:any){
            console.error(err);
            alert(err.message);
        }
    }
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
                <dd className="text-danger">{formik.touched.user_id&&formik.errors.user_id}</dd>
                 <dt>Password</dt>
                <dd><input 
                name="password"
                type="password"
                className="form-control"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                /></dd>

                <dd className="text-danger">{formik.touched.password&&formik.errors.password}</dd>
               </dl>
               <button type="submit" className="btn btn-warning">Login</button>
            </form>
            <Link to="/user-register">Click here to register</Link>
        </div>
    )
}