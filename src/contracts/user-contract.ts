
export interface UserLoginContract
{
    user_id:string;

    password:string;
}


export interface UserContract extends UserLoginContract
{
    user_name:string;
    confirm_password?:string;
    email:string;
}



