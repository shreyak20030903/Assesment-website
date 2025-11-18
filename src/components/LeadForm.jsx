// src/components/LeadForm.jsx
import React, { useState } from "react";
import { sendContact, subscribeEmail } from "../api/api";

export default function LeadForm() {
  const [name,setName]=useState(""); const [email,setEmail]=useState("");
  const [mobile,setMobile]=useState(""); const [city,setCity]=useState("");
  const [loading,setLoading]=useState(false); const [msg,setMsg]=useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setMsg(null);
    try{
      await sendContact({ fullname: name, email, mobile, city });
      await subscribeEmail({ email });
      setMsg({ type: "success", text: "Thank you — we will contact you soon." });
      setName(""); setEmail(""); setMobile(""); setCity("");
    }catch(err){
      console.error(err);
      setMsg({ type: "error", text: "Submission failed — try again." });
    }finally{ setLoading(false); }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      {msg && <div className={`text-sm p-2 rounded ${msg.type==="success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{msg.text}</div>}
      <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full border rounded px-3 py-2" />
      <input required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" type="email" className="w-full border rounded px-3 py-2" />
      <input value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Mobile (optional)" className="w-full border rounded px-3 py-2" />
      <input value={city} onChange={e=>setCity(e.target.value)} placeholder="Area / City" className="w-full border rounded px-3 py-2" />
      <button disabled={loading} type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded">
        {loading ? "Submitting..." : "Get Quote"}
      </button>
    </form>
  );
}
