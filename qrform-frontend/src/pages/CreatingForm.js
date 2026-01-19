import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function CreatingForm() {
    
    const [title, setTitle] = useState("");
    const navigate = useNavigate();

    const create = async () => {
        await api.post("/forms/create", { title });
        navigate("/dashboard")
    };


    return (
        <div className="flex justify-center mt-10">
            <div className="bg-white p-6 shadow rounded w-96">
                <h2 className="font-bold mb-4">Create Form</h2>
                <input className="border p-2 w-full mb-4" type="text" placeholder="Form Title" onChange={(e) => setTitle(e.target.value)} />  
                <button className="bg-green-600 text-white w-full py-2 rounded" onClick={create}>Create</button>
            </div>
        </div>
    );

}