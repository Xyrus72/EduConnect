"use client";
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function DeptChatPage(){
  const router = useRouter();
  const [departmentChats, setDepartmentChats] = useState({});
  const [myDepartment, setMyDepartment] = useState('');
  const deptInputRef = useRef(null);
  const chatContainerRef = useRef(null);

  useEffect(()=>{
    try{
      const dch = localStorage.getItem('departmentChats');
      const md = localStorage.getItem('myDepartment');
      if(dch) setDepartmentChats(JSON.parse(dch));
      if(md) setMyDepartment(md);
    }catch(e){}
  },[]);

  useEffect(()=>{
    try{ if(chatContainerRef.current) chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight; }catch(e){}
  },[departmentChats, myDepartment]);

  function setMyDept(d){ setMyDepartment(d); try{ localStorage.setItem('myDepartment', d); }catch(e){} }

  function sendMyDeptMessage(text){
    if(!myDepartment) return;
    const msg = { id: Date.now(), user: 'You', text, createdAt: new Date().toISOString() };
    setDepartmentChats(dc=>{
      const next = { ...dc };
      next[myDepartment] = [ ...(next[myDepartment]||[]), msg ];
      try{ localStorage.setItem('departmentChats', JSON.stringify(next)); }catch(e){}
      return next;
    });
    if(deptInputRef.current) deptInputRef.current.value = '';
    setTimeout(()=>{ try{ if(chatContainerRef.current) chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight; }catch(e){} }, 50);
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-[#f7faf8] p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
          <div className="flex items-center gap-4">
            <button onClick={()=>router.back()} className="p-2 rounded hover:bg-gray-100"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg></button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6ea87c] to-[#2f6b47] flex items-center justify-center text-white font-bold">{(myDepartment||'D').slice(0,1)}</div>
              <div>
                <div className="font-extrabold text-black">{myDepartment || 'Department Messenger'}</div>
                <div className="text-xs text-gray-500">{myDepartment ? `${(departmentChats[myDepartment]||[]).length} messages` : 'Select a department to begin'}</div>
              </div>
            </div>
          </div>
          <div className="text-sm text-black">Department Messenger</div>
        </div>

        <div className="grid grid-cols-12 gap-6 p-6">
          <div className="col-span-3 bg-white rounded-xl shadow p-4 overflow-auto">
            <div className="text-sm font-semibold text-black mb-3">Departments</div>
            <div className="space-y-2">
              {['Mathematics','Physics','ICT'].map(d=> (
                <div key={d} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-50 ${myDepartment===d ? 'ring-2 ring-[#2f6b47]/40 bg-[#f1fbf5]' : ''}`} onClick={()=>setMyDept(d)}>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold ${myDepartment===d ? 'bg-[#2f6b47] text-white' : 'bg-gray-100 text-black'}`}>{d[0]}</div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-black">{d}</div>
                    <div className="text-xs text-gray-500">{(departmentChats[d]||[]).length} messages</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6 flex flex-col">
            <div ref={chatContainerRef} className="flex-1 p-4 bg-gradient-to-b from-white to-[#f6fbf8] rounded-xl overflow-y-auto space-y-4">
              {(departmentChats[myDepartment]||[]).length === 0 ? (
                <div className="text-center text-gray-600 mt-8">No messages yet — send the first message 👋</div>
              ) : (
                (departmentChats[myDepartment]||[]).map(m => (
                  <div key={m.id} className={`flex ${m.user === 'You' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] p-3 rounded-lg shadow ${m.user === 'You' ? 'bg-gradient-to-br from-[#2f6b47] to-[#2f6b47] text-white' : 'bg-white text-black'}`}>
                      <div className="text-xs font-semibold">{m.user}</div>
                      <div className="mt-1 text-sm">{m.text}</div>
                      <div className={`text-xs mt-2 ${m.user === 'You' ? 'text-white/80' : 'text-black/60'}`}>{new Date(m.createdAt).toLocaleTimeString()}</div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <input ref={deptInputRef} className="flex-1 px-4 py-3 rounded-lg border text-black shadow-sm" placeholder={myDepartment ? `Message ${myDepartment}` : 'Select a department to message'} disabled={!myDepartment} />
              <button onClick={()=>{ const v=deptInputRef.current?.value?.trim(); if(v) sendMyDeptMessage(v); }} disabled={!myDepartment} className={`px-5 py-3 rounded-lg font-semibold ${myDepartment ? 'bg-[#2f6b47] text-white' : 'bg-gray-200 text-black'}`}>Send</button>
            </div>
          </div>

          <div className="col-span-3 bg-white rounded-xl shadow p-4">
            <div className="text-sm font-semibold text-black mb-3">Details</div>
            <div className="text-sm text-black mb-2">Department: <span className="font-bold">{myDepartment || '—'}</span></div>
            <div className="text-sm text-black mb-2">Total messages: <span className="font-bold">{(departmentChats[myDepartment]||[]).length}</span></div>
            <div className="mt-4 text-sm text-gray-600">Tip: This is a demo messenger. Messages are stored in your browser only.</div>
          </div>
        </div>
      </div>
    </main>
  );
}
