import { useContext, useState } from "react";
import axios from "axios";
import { AlignCenter } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom'
import { NoteContext } from '../context/NoteContext'

function Login() {
  const navigate = useNavigate();
  const {getNotes}=useContext(NoteContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post(
      "http://localhost:3300/api/auth/login",
      formData
    );
    alert(res.data.message);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("email", formData.email);
    await getNotes();
    navigate("/");
  };

  return (
    <div className="flex justify-center mt-10">
      <form onSubmit={handleSubmit} className="bg-gray-800 inline-block p-4 text-center rounded">
        <input className="text-lg outline-none border-b-1 p-1" name="email" placeholder="Email" onChange={handleChange} />
        <br />
        <br />
        <input className="text-lg outline-none border-b-1 p-1"
          name="password"
          placeholder="Password"
          type="password"
          onChange={handleChange}
        />
        <br />
        <br />  
        <button className="px-3 py-1 text-base rounded bg-blue-500 hover:bg-blue-600" type="submit">Login</button>
        <br />
        <p className="mt-2">Don't have an account? <Link to="/signup" className="text-blue-500">Signup</Link></p>  
      </form>
    </div>
  );
}

export default Login;
