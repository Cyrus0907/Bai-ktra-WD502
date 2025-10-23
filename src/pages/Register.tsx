import axios from "axios";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
interface RegisterForm{
    username:string,
    email:string,
    password:string,
    confirmPassword:string,
}
export default function Register(){
    const {register, handleSubmit, formState:{errors}} = useForm<RegisterForm>();
    const navigate = useNavigate();
    //submit
    const onSubmit = async (data:RegisterForm)=>{
        if(data.password !== data.confirmPassword){
            toast.error("Mk k khớp!");
            return;
        }
        try {
             await axios.post("http://localhost:3000/register",{
                username:data.username,
                email:data.email,
                password:data.password,

            });
            
            toast.success("Đăng ký thành công");
            navigate("/login")
        } catch (error) {
            console.log(error);
            toast.error("Đăng ký thất bại!");
        }
    }
    return(
        <div className="container mt-5">
            <h2>Đăng ký</h2>
            <form action="" onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label htmlFor="">Username:</label>
                    <input type="text" {...register("username", {required:"Vui lòng nhập tên ng dùng"})} className="form-control" />
                    {errors.username && <span className="text-danger">{errors.username.message}</span>}
                </div>

                <div className="mb-3">
                    <label htmlFor="">Email</label>
                    <input type="email" {...register("email", {required:"Vui lòng nhập email"})} className="form-control" />
                    {errors.email && <span className="text-danger">{errors.email.message}</span>}
                </div>

                <div className="mb-3">
                    <label htmlFor="">Password:</label>
                    <input type="password" {...register("password", {required: "Vui lòng nhập mk", minLength:{value:6, message:"Mk tối thiểu 6 kí tự"}})} className="form-control"/>
                    {errors.password && <span className="text-danger">{errors.password.message}</span>}
                </div>
                 
                 <div className="mb-3">
                    <label htmlFor="">Nhập lại mk</label>
                    <input type="password" {...register("confirmPassword", {required:"Vui lòng nhập lại mk"})} className="form-control"/>
                    {errors.confirmPassword && <span className="text-danger">{errors.confirmPassword.message}</span>}
                 </div>
                
                <button type="submit" className="btn btn-primary">Đăng ký</button>
                
                <div className="mb-3">
                    <small>
                        Đã có tài khoản? <a href="/login">Đăng nhập</a>
                    </small>
                </div>

            </form>

        </div>
    )
}