export interface AppointmentContract
{
    _id?:string
    appointment_id:string;
    title:string;
    description:string;
    date:string;
    user_id:string;
    time:string;
    status?: "upcoming" | "completed" | "cancelled";

}