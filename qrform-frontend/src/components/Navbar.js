import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    }

    return (
        <nav className="bg-white shadow px-6 py-4 flex justify-center space-x-8 ">
            <h1 className='font-bold text-xl text-blue-600' >QR Form System</h1>
            {token && (
                <div className='space-x-4'>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/create-form">Create Form</Link>
                    <button className='text-red-500' onClick={logout}>Logout</button>
                </div>
            )}

        </nav>
    );
}
