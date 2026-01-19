import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();


    const login = async () => {
        const res = await api.post("/auth/login", { username, password });

        localStorage.setItem("token", res.data);
        navigate("/dashboard");

    };

    return (
        <div className="flex h-screen justify-center items-center">
            <div className="bg-white p-8 shadow rounded w-80" >
            <h2 className="text-xl font-bold mb-4"> Admin Login</h2>
            <input className="border p-2 w-full mb-3" type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} /><br/><br/>
            <input className="border p-2 w-full mb-3" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} /><br/><br/>

            <button className="bg-blue-600 text-white w-full py-2 rounded" onClick={login}>Login</button>
        </div>
        </div>
    );
}