import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function Submission() {

    const { id } = useParams();

    const [subs, setSubs] = useState([]);

    useEffect(() => {
        api.get(`/submit/${id}`)
        .then(res => 
            setSubs(res.data));
    }, [id]);

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Submissions</h2>

            {
                subs.map(s => (
                    <div key={s.id} className="bg-white p-4 shadow rounded mb-3" >
                        <p><b>Name:</b>{s.name}</p>
                        <p><b>Email:</b>{s.email}</p>
                        <p><b>Feedback:</b>{s.feedback}</p>
                    </div>
                ))
            }
        </div>
    );
}

