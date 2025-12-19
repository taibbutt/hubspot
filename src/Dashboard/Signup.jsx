import Axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", password_confirmation:""});
  const navigate = useNavigate();

  const UserSave = async (e) => {
    e.preventDefault();

    try {
      const res = await Axios.post("http://192.168.1.47:8001/api/signup", {
        ...form,
        role: "user",
      });

      localStorage.setItem("currentUser", JSON.stringify(res.data));

      alert("Signup successful!");
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert("Signup failed!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

        <form className="space-y-4" onSubmit={UserSave}>
          <div>
            <label className="text-gray-700">Full Name</label>
            <input
              type="text"
              placeholder="Enter Full Name"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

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
           <div>
            <label className="text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              value={form.password_confirmation}
              onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
              required
            />
          </div>
           

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Signup
          </button>

          <p className="text-center text-sm text-gray-600 mt-3">
            Already have an account?
            <a href="/login" className="text-blue-600 hover:underline ml-1">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
