import type { FormEvent } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../Services/LoginService";
import { toast } from "react-toastify";

function Login() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await loginUser(username, password);

    if (res.access_Token) {
      localStorage.setItem("Token", res.access_Token);
      localStorage.setItem("Role", res.role);
      localStorage.setItem("Status", res.status);

      toast.success("login sucessfully ");

      if (localStorage.getItem("Role") === "ADMIN") {
        navigate("/adminDashboard");
      } else {
        navigate("/userDashboard");
      }
    } else {
      toast.error("Invalid Credential...!! ");
    }
  };

  return (
    <>
      <div>
    

        <form
        
          onSubmit={handleLogin}
          autoComplete="off"
          className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-700"
        >
          <div className="backdrop-blur-md bg-white/10 border border-white/20 p-8 rounded-2xl w-80 text-white shadow-lg">

            <h2 className="text-2xl font-semibold text-center mb-6">
              Welcome
            </h2>

            <div className="mb-4">
              <label className="block mb-1 text-sm">Username</label>
              <input
                autoComplete="off"
                onChange={(e) => setUserName(e.target.value)}
                type="text"
                placeholder="Enter username"
                className="w-full p-2 rounded-md bg-gray-800 border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-1 text-sm">Password</label>
              <input
                autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Enter password"
                className="w-full p-2 rounded-md bg-gray-800 border border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button
              disabled={!username || !password}
              type="submit"
              className={`w-full py-2 rounded-md font-medium transition 
                ${!username || !password
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-purple-600 hover:bg-purple-700"}
              `}
            >
              Sign In
            </button>

            

          </div>
        </form>

      </div>
    </>
  )
}

export default Login
