import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
const UserLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://192.168.1.47:8001/api/login",
      {
        email: form.email,
        password: form.password
      }
    );

    console.log("API Response:", res.data); 

    
    if (res.data.status === true || res.data.success === true) {

      alert("Login successful");

      
      const loginData = {
        token: res.data.token,
        user: res.data.user,
        role: res.data.user.role   
      };

      localStorage.setItem("loggedInUser", JSON.stringify(loginData));


     
      if (res.data.user.role === "admin") {
        navigate("/");   
      } else {
        navigate("/");      
      }
    } 
    else {
      alert("Invalid email or password");
    }

  } catch (error) {

    if (error.response?.status === 401) {
      alert("Wrong email or password!");
    } else {
      alert("Server error!");
    }

    console.log(error);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

        <form className="space-y-4" onSubmit={UserLogin}>
          <div>
            <label className="text-gray-700">Email</label>
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-600 mt-3">
            Don't have an account?
            <a href="/signup" className="text-blue-600 hover:underline ml-1">
              Signup
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
