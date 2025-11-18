// src/pages/Clients.jsx
import React, { useEffect, useState } from "react";
import { getClients, normalizePath } from "../api/api";

export default function Clients(){
  const [clients,setClients] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    (async()=>{
      try{
        setLoading(true);
        const res = await getClients();
        const list = (res?.data ?? []).map(c => ({ ...c, imagePath: normalizePath(c.imagePath) }));
        setClients(list);
      }catch(e){
        console.error(e);
        setClients([]);
      }finally{ setLoading(false); }
    })();
  },[]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-indigo-600">Happy Clients</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? Array.from({length:4}).map((_,i)=>(<div key={i} className="h-36 bg-white animate-pulse rounded-lg" />)) :
            (clients.length ? clients.map(c=>(
              <div key={c.id} className="bg-white rounded-lg p-4 shadow text-center">
                <img src={c.imagePath || "/assets/logos/client-1.png"} alt={c.name} className="h-20 mx-auto object-contain" />
                <h4 className="mt-3 font-semibold">{c.name}</h4>
                <p className="text-sm text-gray-500">{c.designation}</p>
                <p className="mt-2 text-gray-600 text-sm">{c.description}</p>
              </div>
            )) : <div>No clients yet. Add from Admin.</div>)
          }
        </div>
      </div>
    </div>
  );
}
