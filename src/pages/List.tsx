import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
interface ListProps {
  id:number,
  courseName:string,
  views:number,
  thumnail:string,
  note:string,
  category:"Toán học" | "Văn học" | "Lập trình" | "Tiếng Anh",
}

export default function List() {
  const [course, setCourse] = useState<ListProps[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchCourses = async ()=>{
    const res = await axios.get<ListProps[]>("http://localhost:3000/courses");
    setCourse(res.data);
    setLoading(false);
  };
  //xóa sp
  const handleDelete = async(id:number)=>{
   if(window.confirm("Bạn chắc chắn xóa k?")){
    await axios.delete(`http://localhost:3000/courses/${id}`);
    toast.success("Xóa thành công");
    fetchCourses();
   }

  }
  useEffect(()=>{
    setLoading(true);
    fetchCourses();
  },[]);
  if(loading) return <div>Loading...</div>;
  return (
    <div className="mt-5">
      <h2>Danh sách khóa học</h2>
      <Link to={"/course/add"}>
        <button className="btn btn-primary mb-4 leftff">Thêm khóa học</button>
      </Link>
      <div className="mb3">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên khóa học</th>
              <th>Views</th>
              <th>Thumnail</th>
              <th>Ghi chú</th>
              <th>Danh mục khóa học</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {course.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.courseName}</td>
                <td>{a.views}</td>
                <td>
                  <img src={a.thumnail ?? "https://picsum.photos/200/300"} alt={a.courseName}
                  className="form-control" 
                  style={{width: 100,height:80, objectFit:"cover"}} />
                </td>
                <td style={{maxWidth:300}}>{a.note}</td>
                <td>{a.category}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Link to={`/edit/${a.id}`} className="btn btn-primary">Sửa</Link>
                    
                    {/* <button onClick={()=>handleDelete(a.id)} className="btn btn-danger ms-2">Xóa</button> */}
                    <button onClick={()=>handleDelete(a.id)} className="btn btn-danger">Xóa</button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}