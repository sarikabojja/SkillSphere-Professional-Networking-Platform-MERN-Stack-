import axios from "axios";
import { useState } from "react";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }
      );
      alert(res.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <form onSubmit={handleSubmit}>
          <h2>Register</h2>

          <input name="name"  placeholder="User_Name" onChange={handleChange}/>

          <input name="email"  type="email"  placeholder="Email.." onChange={handleChange}/>

          <input name="password" type="password"  placeholder="Password.." onChange={handleChange}/>

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Register;