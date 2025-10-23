
import axios from "axios";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

interface AddProps {
  id:number,
  courseName:string,
  views:number,
  thumbnail:string,
  note:string,
  category:"Toán học" | "Văn học" | "Lập trình" | "Tiếng Anh",
}
export default function Add(){
  const {register, handleSubmit, formState:{errors}} = useForm<AddProps>();
  const navigate = useNavigate();
  const onSubmit = async (data:AddProps)=>{
    console.log(data);
    
    try {
      await axios.post("http://localhost:3000/courses", data);
      toast.success("Thêm khóa học thành công");
      navigate("/course");
    } catch (error) {
      console.log(error);
      
      toast.error("Thêm khóa học thất bại");
      
    }
  }
  return(
    <div className="container mt-5">
      <h2>Thêm khóa học mới</h2>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="" >Tên khóa học</label>
          <input type="text" {...register("courseName", {required:"Vui lòng nhập tên khóa học", minLength:{value:3, message:"Tên ít nhất phải 3 ký tự"}})} className="form-control"/>
          {errors.courseName && <span className="text-danger">{errors.courseName.message}</span>}
        </div>

        <div className="mb-3">
          <label htmlFor="">Views</label>
          <input type="number" {...register("views", {required:"Vui lòng nhập số lượt xem", min:{value:0, message:"Lượt xem k đc nhỏ hơn 0"}})} className="form-control"/>
          {errors.views && <span className="text-danger">{errors.views.message}</span>}
        </div>

        <div className="mb-3">
          <label htmlFor="">Ảnh khóa học</label>
          <input type="text" {...register("thumbnail", {required:"Vui lòng nhập URL ảnh"})} className="form-control"/>
          {errors.thumbnail && <span className="text-danger">{errors.thumbnail.message}</span>}
        </div>

        <div className="mb-3">
          <label htmlFor="">Ghi chú</label>
          <input type="text" {...register("note")} className="form-control"/>
        </div>

        <div className="mb3">
          <label htmlFor="">Danh mục</label>
          <select className="form-select" id="" {...register("category", {required:"Vui lòng chọn danh mục"})}>
            <option value="Toán học">Toán học</option>
            <option value="Văn học">Văn học</option>
            <option value="Lập trình">Lập trình</option>
            <option value="Tiếng anh">Tiếng anh</option>
          </select>
          {errors.category && <span className="text-danger">{errors.category.message}</span>}
        </div>
        <div className="submit">
          <button className="btn btn-primary">Thêm</button>
        </div>

      </form>
    </div>
  )
}