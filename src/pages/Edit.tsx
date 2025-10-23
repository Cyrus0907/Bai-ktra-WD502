
import axios from "axios";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
interface AddProps {
  id:number,
  courseName:string,
  views:number,
  thumbnail:string,
  note:string,
  category:"Toán học" | "Văn học" | "Lập trình" | "Tiếng Anh",
}
export default function Edit(){
  const {id} = useParams();
  const {register, handleSubmit, formState:{errors},reset} = useForm<AddProps>();
  const navigate = useNavigate();
  // load dữ liệu theo id
  useEffect(()=>{
    const fetchCourses = async()=>{
      try {
        const res = await axios.get(`http://localhost:3000/courses/${id}`);
        reset(res.data);
      } catch (error) {
        console.log(error);
        
        toast.error("K tìm thấy khóa học");
        navigate("/");
        
      }
    };
    fetchCourses();
  },[id,reset,navigate])
  

  const onSubmit = async (data:AddProps)=>{
    console.log(data);
    
    try {
      await axios.put(`http://localhost:3000/courses/${id}`, data);
      toast.success("Sửa khóa học thành công");
      navigate("/course");
    } catch (error) {
      console.log(error);
      
      toast.error("Sửa khóa học thất bại");
      
    }
  }
  return(
    <div className="container mt-5">
      <h2>Sửa khóa học</h2>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="" >Tên khóa học</label>
          <input type="text" {...register("courseName", {required:"Vui lòng nhập tên khóa học", minLength:{value:3, message:"Tên ít nhất phải 3 ký tự"}})} />
          {errors.courseName && <span className="text-danger">{errors.courseName.message}</span>}
        </div>

        <div className="mb-3">
          <label htmlFor="">Views</label>
          <input type="number" {...register("views", {required:"Vui lòng nhập số lượt xem", min:{value:0, message:"Lượt xem k đc nhỏ hơn 0"}})} />
          {errors.views && <span className="text-danger">{errors.views.message}</span>}
        </div>

        <div className="mb-3">
          <label htmlFor="">Ảnh khóa học</label>
          <input type="text" {...register("thumbnail", {required:"Vui lòng nhập URL ảnh"})} />
          {errors.thumbnail && <span className="text-danger">{errors.thumbnail.message}</span>}
        </div>

        <div className="mb-3">
          <label htmlFor="">Ghi chú</label>
          <input type="text" {...register("note")} />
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
          <button className="btn btn-primary">Lưu thay đổi</button>
        </div>

      </form>
    </div>
  )
}