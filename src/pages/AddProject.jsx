// src/pages/AddProject.jsx
import React, { useState } from "react";
import { addProject } from "../api/api";

export default function AddProject(){
  const [name,setName]=useState(""); const [desc,setDesc]=useState(""); const [file,setFile]=useState(null);
  const [loading,setLoading]=useState(false); const [msg,setMsg]=useState(null);

  async function handleSubmit(e){
    e.preventDefault();
    if(!file){ setMsg({type:"error", text:"Please choose an image."}); return; }
    setLoading(true); setMsg(null);
    try{
      const meta = { name, description: desc };
      const res = await addProject(meta, file);
      setMsg({type:"success", text:"Project added."});
      setName(""); setDesc(""); setFile(null);
    }catch(err){
      console.error(err); setMsg({type:"error", text:"Upload failed."});
    }finally{ setLoading(false); }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-indigo-600">Add Project</h2>
        {msg && <div className={`mt-4 p-2 rounded ${msg.type==="success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{msg.text}</div>}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Project name" required className="w-full border rounded px-3 py-2" />
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="w-full border rounded px-3 py-2" />
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
          <button disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded">{loading ? "Uploading..." : "Upload Project"}</button>
        </form>
      </div>
    </div>
  );
}
