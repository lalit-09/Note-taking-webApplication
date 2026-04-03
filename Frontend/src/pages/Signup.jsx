import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom'

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3300/api/auth/signup", formData);
    alert("Signup successful");
    setFormData({
      name: "",
      email: "",
      password: ""
    });
    navigate("/");
  };

  return (
     <div className="flex justify-center mt-10">
    <form onSubmit={handleSubmit} className="bg-gray-800 inline-block p-4 text-center rounded">
      <input className="text-lg outline-none border-b-1 p-1" name="name" placeholder="Name" onChange={handleChange} />
      <br />
      <br />
      <input className="text-lg outline-none border-b-1 p-1" name="email" placeholder="Email" onChange={handleChange} />
      <br /><br />
      <input className="text-lg outline-none border-b-1 p-1" name="password" placeholder="Password" type="password" onChange={handleChange} />
      <br /><br />
      <button className="px-3 py-1 text-base rounded bg-blue-500 hover:bg-blue-600" type="submit">Signup</button>
      <p className="mt-2">Already have an account? <Link to="/login" className="text-blue-500">Login</Link></p>
    </form>
    </div>
  );
}

export default Signup;

