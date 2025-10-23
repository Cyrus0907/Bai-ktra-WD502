import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";
import List from "./pages/List";
import Add from "./pages/Add";
import Edit from "./pages/Edit";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Layout from "./pages/Layout";
function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" index element={<Layout/>}/>
        <Route path="course" element={<List/>}/>
        <Route path="course/add" element={<Add/>}/>
        <Route path="/edit/:id" element={<Edit/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>
    </>
  );
}

export default App;
