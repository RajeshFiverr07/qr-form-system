import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function SubmitForm() {

    const { id } = useParams();

    const [data, setData] = useState({ name: "", email: "", feedback:"" }) // {'a':10, 'b':20, 30, 40, 50} = all => all['e']

    const submit = async () => {
        await api.post("/submit", { ...data, formId: id });
        alert("Submitted Successfully");
    };

    return (
        <div className="flex justify-center mt-10">
            <div className="bg-white p-6 shadow rounded w-96">
            <h2 className="font-bold mb-4">Submit Feedback</h2>

            <input className="border p-2 w-full mb-2" type="text" placeholder="Name" onChange={e => setData({ ...data, name: e.target.value })} />
            <input className="border p-2 w-full mb-2" type="email" placeholder="Email" onChange={e => setData({ ...data, email: e.target.value })} />
            <textarea className="border p-2 w-full mb-4" placeholder="Feedback" onChange={e => setData({ ...data, feedback: e.target.value })} />

            <button onClick={submit} className="bg-blue-600 text-white w-full py-2 rounded">Submit</button>
        </div>
        </div>
    );
}
