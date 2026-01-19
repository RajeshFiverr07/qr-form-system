import { useEffect, useState } from "react";
import api from "../api/api";
import { downloadQr } from "../api/formApi";
import { Link } from "react-router-dom";

export default function Dashboard() {

    const [forms, setForms] = useState([]);

    useEffect(()=> {
        api.get("/forms/all")
        .then((res) => setForms(res.data));
    }, []);

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Forms</h2>

            { forms.map(f => (
                <div className="bg-white p-4 shadow rounded mb-3">
                    <h3 className="font-semibold">{f.title}</h3>
                    <div className="mt-2 space-x-4">
                        <button className="text-blue-600" onClick={() => downloadQr(f.id)}>Download QR</button>
                        <Link className="text-green-600" to={`/submissions/${f.id}`}>View Submissions</Link>
                    </div>
                </div>
            )) }
        </div>
    );
}