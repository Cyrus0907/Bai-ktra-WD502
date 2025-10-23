import axios from "axios";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
interface LoginForm{
    email:string,
    password:string,
}
export default function Login(){
    const {register, handleSubmit, formState:{errors}} = useForm<LoginForm>();
    const navigate = useNavigate();
    //submit
    const onSubmit = async (data:LoginForm)=>{
        try {
            const res = await axios.post("http://localhost:3000/login",data);
            localStorage.setItem("token",res.data.accessToken);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            toast.success("Đăng nhập thành công");
            navigate("/list")
        } catch (error) {
            console.log(error);
            toast.error("Đăng nhập thất bại!");
        }
    }
    return(
        <div className="container mt-5">
            <h2>Đăng nhập</h2>
            <form action="" onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label htmlFor="">Email:</label>
                    <input type="email" {...register("email", {required:"Vui lòng nhập email"})} className="form-control" />
                    {errors.email && <span className="text-danger">{errors.email.message}</span>}
                </div>

                <div className="mb-3">
                    <label htmlFor="">Password:</label>
                    <input type="password" {...register("password", {required: "Vui lòng nhập mk"})} className="form-control"/>
                    {errors.password && <span className="text-danger">{errors.password.message}</span>}
                </div>
                
                <button type="submit" className="btn btn-primary">Đăng nhập</button>
                
                <div className="mb-3">
                    <small>
                        Chưa có tài khoản? <a href="/register">Đăng ký</a>
                    </small>
                </div>

            </form>

        </div>
    )
}