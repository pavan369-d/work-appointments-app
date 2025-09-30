import { createContext, useContext, useEffect, useInsertionEffect, useReducer } from 'react'

let UserContext = createContext();

let initialValues = {
  userId:null
}

function userReducer(state,action){
    switch(action.type){
      case "Login":
        return {userId:action.payload};
      case "Logout":
        return {userId:action.payload};
      default:
        return state;
    }
}
export function UserContextProvider({children}){
    const [state,dispatch] = useReducer(userReducer,initialValues)
    
    useEffect(()=>{
        const userid = localStorage.getItem("userId");

        if(userid){
            const parsedId = JSON.parse(userid);
            if(parsedId){
                dispatch({type:"Login",payload:parsedId})
            }
        }
        
    },[])

 
    return(
       <UserContext.Provider value={{state,dispatch}}>
        {children}
       </UserContext.Provider>
    )
}

export function useUserContext(){
    return useContext(UserContext);
}