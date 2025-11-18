// src/components/ProjectsSection.jsx
import React, { useEffect, useState } from "react";
import { getProjects, normalizePath } from "../api/api";

export default function ProjectsSection(){
  const [projects,setProjects] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    (async()=>{
      try {
        setLoading(true);
        const res = await getProjects();
        let list = res?.data ?? [];
        list = list.map(p => ({ ...p, imagePath: normalizePath(p.imagePath) }));
        setProjects(list);
      } catch(e){
        console.error(e);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    })();
  },[]);

  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-indigo-600">Our Projects</h2>
        <p className="mt-2 text-gray-500">We know what buyers look for and deliver results.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {loading ? Array.from({length:5}).map((_,i)=>(<div key={i} className="h-56 bg-white animate-pulse rounded-lg" />)) :
            (projects.length ? projects.map(p=>(
              <div key={p.id} className="bg-white rounded-lg shadow p-0 overflow-hidden">
                <img src={p.imagePath || "/assets/projects/default-project.jpg"} alt={p.name} className="h-36 w-full object-cover" />
                <div className="p-4 text-left">
                  <h4 className="font-semibold text-indigo-600">{p.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">Project • Location</p>
                  <div className="mt-3">
                    <button className="text-white bg-orange-500 px-3 py-1 rounded">See more</button>
                  </div>
                </div>
              </div>
            )) : (
              [1,2,3,4,5].map(i=>(
                <div key={i} className="bg-white rounded-lg shadow p-0 overflow-hidden">
                  <img src={`/assets/projects/project-${i}.jpg`} alt={`p${i}`} className="h-36 w-full object-cover" onError={(e)=>e.target.src="/assets/projects/default-project.jpg"} />
                  <div className="p-4">
                    <h4 className="font-semibold text-indigo-600">Project {i}</h4>
                    <p className="text-sm text-gray-500 mt-1">Project • Location</p>
                    <div className="mt-3"><button className="text-white bg-orange-500 px-3 py-1 rounded">See more</button></div>
                  </div>
                </div>
              ))
            ))
          }
        </div>
      </div>
    </section>
  );
}
