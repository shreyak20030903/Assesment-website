// src/pages/Projects.jsx
import React, { useEffect, useState } from "react";
import { getProjects, normalizePath } from "../api/api";

export default function ProjectsPage(){
  const [projects,setProjects] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    (async()=>{
      try{
        setLoading(true);
        const res = await getProjects();
        const list = (res?.data ?? []).map(p => ({ ...p, imagePath: normalizePath(p.imagePath) }));
        setProjects(list);
      }catch(e){ console.error(e); setProjects([]); } finally { setLoading(false); }
    })();
  },[]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-indigo-600">Projects</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? Array.from({length:6}).map((_,i)=>(<div key={i} className="h-56 bg-white animate-pulse rounded-lg" />)) :
            (projects.length ? projects.map(p=>(
              <div key={p.id} className="bg-white rounded-lg shadow overflow-hidden">
                <img src={p.imagePath || "/assets/projects/default-project.jpg"} alt={p.name} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <h4 className="font-semibold text-indigo-600">{p.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">{p.description}</p>
                </div>
              </div>
            )) : <div>No projects yet. Add from Admin.</div>)
          }
        </div>
      </div>
    </div>
  );
}
