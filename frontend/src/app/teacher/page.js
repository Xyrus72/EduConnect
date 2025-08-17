"use client";
import { useState, useEffect, useRef } from 'react';

export default function TeacherPage(){
  const [materials, setMaterials] = useState([
    { id: 1, title: 'Syllabus - Term 1', type: 'PDF', uploadedAt: '2025-07-01' },
    { id: 2, title: 'Chapter 3 Notes', type: 'DOCX', uploadedAt: '2025-07-10' }
  ]);
  const [fileTitle, setFileTitle] = useState('');
  const [fileType, setFileType] = useState('PDF');
  const [modal, setModal] = useState(null); // 'notice' | 'exam' | 'attendance' | 'message'
  const [notices, setNotices] = useState([]);
  const [exams, setExams] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [rollStates, setRollStates] = useState(Array(50).fill(true)); // true=present, false=absent
  const [messages, setMessages] = useState([]);

  // Department & Section chat (localStorage-backed demo)
  const [designatedDepartment, setDesignatedDepartment] = useState('');
  const [sectionId, setSectionId] = useState('');
  const [myDepartment, setMyDepartment] = useState('');
  const [departmentChats, setDepartmentChats] = useState({}); // { dept: [msg] }
  const [sectionChats, setSectionChats] = useState({}); // { section: [msg] }
  const deptInputRef = useRef(null);
  const sectionInputRef = useRef(null);
  const chatContainerRef = useRef(null);

  // form states
  const [noticeText, setNoticeText] = useState('');
  const [examTitle, setExamTitle] = useState('');
  const [examDate, setExamDate] = useState('');
  const [examTime, setExamTime] = useState('');
  const [examMode, setExamMode] = useState('Online');
  const [attendanceClass, setAttendanceClass] = useState('');
  const [attendanceDate, setAttendanceDate] = useState('');
  const [messageText, setMessageText] = useState('');

  function handleUpload(e){
    e.preventDefault();
    if(!fileTitle) return;
    const id = Date.now();
    setMaterials(m => [{ id, title: fileTitle, type: fileType, uploadedAt: new Date().toISOString().slice(0,10) }, ...m]);
    setFileTitle('');
  }

  function handleDownload(id){
    const item = materials.find(x => x.id === id);
    if(!item) return;
    const content = `Title: ${item.title}\nType: ${item.type}\nUploaded: ${item.uploadedAt}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.title.replace(/\s+/g,'_')}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleDeleteMaterial(id){
    setMaterials(m => m.filter(x => x.id !== id));
  }

  function openModal(type){
    setModal(type);
  }

  function closeModal(){
    setModal(null);
    // reset small forms
    setNoticeText(''); setExamTitle(''); setExamDate(''); setAttendanceClass(''); setAttendanceDate(''); setMessageText('');
  }

  function submitNotice(e){
    e.preventDefault();
    if(!noticeText.trim()) return;
    setNotices(n => [{ id: Date.now(), text: noticeText, createdAt: new Date().toISOString() }, ...n]);
    closeModal();
  }

  function submitExam(e){
    e.preventDefault();
    if(!examTitle.trim() || !examDate || !examTime || !examMode) return;
    setExams(x => [{ id: Date.now(), title: examTitle, date: examDate, time: examTime, mode: examMode }, ...x]);
    // reset fields
    setExamTitle(''); setExamDate(''); setExamTime(''); setExamMode('Online');
    closeModal();
  }

  function submitAttendance(e){
    e.preventDefault();
    if(!attendanceClass.trim() || !attendanceDate) return;
  const rolls = rollStates.map((present, idx) => ({ roll: idx+1, present }));
  setAttendance(a => [{ id: Date.now(), className: attendanceClass, date: attendanceDate, rolls }, ...a]);
  closeModal();
  setRollStates(Array(50).fill(true));
    setAttendance(a => [{ id: Date.now(), className: attendanceClass, date: attendanceDate }, ...a]);
    closeModal();
  }

  function submitMessage(e){
    e.preventDefault();
    if(!messageText.trim()) return;
    setMessages(m => [{ id: Date.now(), text: messageText, createdAt: new Date().toISOString() }, ...m]);
    closeModal();
  }

  // load dept/section chats from localStorage
  useEffect(()=>{
    // auto-scroll messenger when chats change or messenger opens
    try{
      if(chatContainerRef.current){
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }catch(e){}
  },[departmentChats, myDepartment, modal]);

  useEffect(()=>{
    try{
      const dch = localStorage.getItem('departmentChats');
      const sch = localStorage.getItem('sectionChats');
      const ds = localStorage.getItem('designatedDepartment');
      const ss = localStorage.getItem('sectionId');
      const md = localStorage.getItem('myDepartment');
      if(dch) setDepartmentChats(JSON.parse(dch));
      if(sch) setSectionChats(JSON.parse(sch));
      if(ds) setDesignatedDepartment(ds);
      if(ss) setSectionId(ss);
      if(md) setMyDepartment(md);
    }catch(e){}
  },[]);

  // focus messenger input and ensure scroll when messenger opens
  useEffect(()=>{
    if(modal === 'deptChat'){
      setTimeout(()=>{
        try{
          deptInputRef.current?.focus();
          if(chatContainerRef.current) chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }catch(e){}
      },100);
    }
  },[modal, myDepartment]);

  function chooseDepartment(d){ setDesignatedDepartment(d); try{ localStorage.setItem('designatedDepartment', d); }catch(e){} }
  function setSection(s){ setSectionId(s); try{ localStorage.setItem('sectionId', s); }catch(e){} }

  function sendDeptMessage(text){ if(!designatedDepartment) return; const msg={ id:Date.now(), user:'You', text, createdAt:new Date().toISOString() }; setDepartmentChats(dc=>{ const next={...dc}; next[designatedDepartment]=[...(next[designatedDepartment]||[]), msg]; try{ localStorage.setItem('departmentChats', JSON.stringify(next)); }catch(e){} return next; }); if(deptInputRef.current) deptInputRef.current.value=''; }

  function sendMyDeptMessage(text){
    if(!myDepartment) return;
    const msg={ id:Date.now(), user:'You', text, createdAt:new Date().toISOString() };
    setDepartmentChats(dc=>{
      const next={...dc};
      next[myDepartment]=[...(next[myDepartment]||[]), msg];
      try{ localStorage.setItem('departmentChats', JSON.stringify(next)); }catch(e){}
      return next;
    });
    if(deptInputRef.current) deptInputRef.current.value='';
    // scroll to bottom after render
    setTimeout(()=>{ try{ if(chatContainerRef.current){ chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight; } }catch(e){} }, 50);
  }


  function setMyDept(d){ setMyDepartment(d); try{ localStorage.setItem('myDepartment', d); }catch(e){} }

  function sendSectionMessage(text){ if(!sectionId) return; const msg={ id:Date.now(), user:'You', text, createdAt:new Date().toISOString() }; setSectionChats(sc=>{ const next={...sc}; next[sectionId]=[...(next[sectionId]||[]), msg]; try{ localStorage.setItem('sectionChats', JSON.stringify(next)); }catch(e){} return next; }); if(sectionInputRef.current) sectionInputRef.current.value=''; }

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#f3fbf6] via-[#e6f7ef] to-[#eef7ff] m-0 p-0 flex flex-col">
      <div className="w-full flex-1 min-h-0">
        <header className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-6 w-full px-8 py-12">
          <div className="flex-1 flex items-center gap-6 px-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#6ea87c] to-[#2f6b47] flex items-center justify-center text-4xl font-extrabold text-white shadow-lg ring-2 ring-white/90">T</div>
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-black leading-tight">Teacher Dashboard</h1>
              <p className="text-lg text-black mt-3">Manage classes, materials and communicate with students — fast.</p>
              <div className="mt-4 flex gap-3 text-sm">
                <span className="px-3 py-2 bg-white text-black rounded-full font-bold">Classes: 6</span>
                <span className="px-3 py-2 bg-white text-black rounded-full font-bold">Students: 240</span>
                <span className="px-3 py-2 bg-white text-black rounded-full font-bold">Pending: 3</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3 items-center px-4">
            <button className="px-5 py-3 bg-white text-black rounded-lg border shadow hover:scale-105 transition font-semibold">Profile</button>
            <button className="px-5 py-3 bg-[#2f6b47] text-white rounded-lg shadow hover:scale-105 transition font-semibold">Logout</button>
          </div>
        </header>

    <section className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 px-8 py-8 flex-1 min-h-0 overflow-auto">
          <aside className="w-full flex flex-col items-start justify-center bg-transparent">
      <div className="w-full bg-white/95 rounded-3xl p-10 shadow-2xl border border-gray-200 h-full flex flex-col justify-between">
              <h2 className="font-extrabold text-3xl text-black mb-6">Quick Actions</h2>
              <div className="grid gap-4">
                <button onClick={()=>openModal('notice')} className="w-full text-left px-6 py-5 rounded-xl bg-[#2f6b47] text-white text-xl font-extrabold">📢 Post Notice</button>
                <button onClick={()=>openModal('exam')} className="w-full text-left px-6 py-5 rounded-xl bg-white border text-black text-xl font-extrabold">📝 Create Exam</button>
                <button onClick={()=>openModal('attendance')} className="w-full text-left px-6 py-5 rounded-xl bg-white border text-black text-xl font-extrabold">📋 Take Attendance</button>
                <button onClick={()=>openModal('message')} className="w-full text-left px-6 py-5 rounded-xl bg-white border text-black text-xl font-extrabold">✉️ Message Students</button>
                <button onClick={()=>openModal('setDept')} className="w-full text-left px-6 py-5 rounded-xl bg-white border text-black text-xl font-extrabold">💬 My Dept: {myDepartment || 'Set'}</button>
              </div>
              <div className="mt-8">
                {/* Subject buttons removed as requested */}
                <div className="flex flex-col gap-3">

                  {/* Department chat inline removed - use My Dept messenger modal instead */}
                </div>
              </div>
              {/* Notices Section (always visible) */}
              <div className="mt-10">
                <h3 className="font-extrabold text-xl text-black mb-3">Posted Notices</h3>
                {notices.length === 0 ? (
                  <div className="p-4 rounded-lg border border-dashed border-gray-200 text-sm text-gray-600">No notices yet. Click "Post Notice" to create one.</div>
                ) : (
                  <ul className="space-y-3">
                    {notices.map(n => (
                      <li key={n.id} className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg shadow">
                        <div className="font-bold text-black">{n.text}</div>
                        <div className="text-xs text-black mt-1">{new Date(n.createdAt).toLocaleString()}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {/* Exams will appear on the right column */}
            </div>
          </aside>

          <div className="w-full flex items-start justify-center h-full">
            <div className="w-full">
              {/* Upcoming Exams (always visible) */}
              <div className="bg-white/95 rounded-3xl p-6 shadow-2xl border border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-extrabold text-2xl text-black">Upcoming Exams</h3>
                    <div className="text-sm text-black">Scheduled assessments</div>
                  </div>
                  <div className="text-sm text-black">Total: <span className="font-bold">{exams.length}</span></div>
                </div>
                {exams.length === 0 ? (
                  <div className="p-4 rounded-lg border border-dashed border-gray-200 text-sm text-gray-600">No upcoming exams. Use "Create Exam" to schedule one.</div>
                ) : (
                  <div className="grid gap-3">
                    {exams.map(e => (
                      <div key={e.id} className="p-4 bg-gradient-to-r from-blue-50 to-white border-l-4 border-blue-400 rounded-xl shadow hover:shadow-lg transition flex items-center justify-between">
                        <div>
                          <div className="font-extrabold text-black">{e.title}</div>
                          <div className="text-xs text-black mt-1">{e.date} • {e.time}</div>
                        </div>
                        <div className={e.mode === 'Online' ? 'text-green-700 font-bold' : 'text-red-700 font-bold'}>{e.mode}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Materials - moved above upload and upgraded */}
              <div className="bg-white/100 rounded-3xl p-6 shadow-2xl border border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-extrabold text-2xl text-black">Materials</h3>
                    <div className="text-sm text-black">Latest uploads</div>
                  </div>
                  <div className="text-sm text-black">Total: <span className="font-bold">{materials.length}</span></div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {materials.map(m => (
                    <div key={m.id} className="flex items-center gap-4 p-4 rounded-xl bg-white shadow hover:shadow-lg transition">
                      <div className="w-14 h-14 rounded-lg bg-black/5 flex items-center justify-center text-black font-bold">{m.type}</div>
                      <div className="flex-1">
                        <div className="font-extrabold text-black text-lg">{m.title}</div>
                        <div className="text-xs text-black mt-1">{m.type} • {m.uploadedAt}</div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button onClick={()=>handleDownload(m.id)} className="px-3 py-1 bg-[#2f6b47] text-white rounded">Download</button>
                        <button onClick={()=>handleDeleteMaterial(m.id)} className="px-3 py-1 border rounded text-black">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload Teaching Materials */}
              <div className="bg-white/95 rounded-3xl p-8 shadow-2xl border border-gray-200 mb-6">
                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-extrabold text-2xl text-black">Upload Teaching Materials</h3>
                    <p className="text-sm text-black">Quick upload for class materials (demo).</p>
                  </div>
                  <form onSubmit={handleUpload} className="flex gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                    <input value={fileTitle} onChange={e=>setFileTitle(e.target.value)} placeholder="File title" className="px-4 py-3 border rounded-lg w-full sm:w-80 text-black" />
                    <select value={fileType} onChange={e=>setFileType(e.target.value)} className="px-4 py-3 border rounded-lg text-black">
                      <option>PDF</option>
                      <option>DOCX</option>
                      <option>Image</option>
                    </select>
                    <button type="submit" className="px-5 py-3 bg-[#2f6b47] text-white rounded-lg font-semibold">Upload</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* Modals for actions */}
      {modal === 'notice' && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-xl">
            <h3 className="text-lg font-semibold mb-3">Post Notice</h3>
            <form onSubmit={submitNotice} className="flex flex-col gap-3">
              <textarea value={noticeText} onChange={e=>setNoticeText(e.target.value)} rows={6} className="border p-3 rounded text-black bg-white" placeholder="Write notice details..." />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#2f6b47] text-white rounded">Post</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'exam' && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-xl">
            <h3 className="text-lg font-semibold mb-3">Create Exam</h3>
            <form onSubmit={submitExam} className="flex flex-col gap-3">
              <input value={examTitle} onChange={e=>setExamTitle(e.target.value)} className="border p-3 rounded text-black" placeholder="Exam title" />
              <input value={examDate} onChange={e=>setExamDate(e.target.value)} type="date" className="border p-3 rounded text-black" />
              <input value={examTime} onChange={e=>setExamTime(e.target.value)} type="time" className="border p-3 rounded text-black" />
              <select value={examMode} onChange={e=>setExamMode(e.target.value)} className="border p-3 rounded text-black">
                <option>Online</option>
                <option>Offline</option>
              </select>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#2f6b47] text-white rounded">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'attendance' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-2xl shadow-2xl relative">
            <div className="sticky top-0 bg-white z-10 pb-2 mb-2">
              <h3 className="text-2xl font-extrabold text-black mb-2">Take Attendance</h3>
              <div className="flex gap-4 items-center">
                <input value={attendanceClass} onChange={e=>setAttendanceClass(e.target.value)} className="border p-3 rounded text-black font-semibold" placeholder="Class/Section" />
                <input value={attendanceDate} onChange={e=>setAttendanceDate(e.target.value)} type="date" className="border p-3 rounded text-black font-semibold" />
              </div>
            </div>
            <form onSubmit={submitAttendance} className="flex flex-col gap-4">
              <div className="flex justify-between items-center mb-2 px-1">
                <span className="font-bold text-black">Total Present: <span className="text-green-700">{rollStates.filter(Boolean).length}</span></span>
                <span className="font-bold text-black">Total Absent: <span className="text-red-600">{rollStates.filter(v=>!v).length}</span></span>
              </div>
              <div className="overflow-y-auto max-h-72 border rounded-xl p-4 bg-white">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {rollStates.map((present, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-gray-50 rounded-lg p-2 shadow-sm">
                      <span className="font-bold text-black">Roll {idx+1}</span>
                      <button type="button"
                        onClick={()=>setRollStates(rs => rs.map((v,i)=>i===idx?!v:v))}
                        className={present
                          ? "px-3 py-1 rounded-full bg-green-600 text-white font-bold shadow transition-all duration-150 scale-105"
                          : "px-3 py-1 rounded-full bg-red-500 text-white font-bold shadow transition-all duration-150 scale-100"}
                        style={{outline:'none'}}
                      >{present ? "Present" : "Absent"}</button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={closeModal} className="px-5 py-2 border rounded-lg text-black font-bold bg-gray-100 hover:bg-gray-200">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-[#2f6b47] text-white rounded-lg font-bold shadow hover:bg-green-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'message' && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-xl">
            <h3 className="text-lg font-semibold mb-3">Message Students</h3>
            <form onSubmit={submitMessage} className="flex flex-col gap-3">
              <textarea value={messageText} onChange={e=>setMessageText(e.target.value)} rows={5} className="border p-3 rounded text-black bg-white" placeholder="Write message..." />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={closeModal} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#2f6b47] text-white rounded">Send</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'deptChat' && (
        <div className="fixed inset-0 bg-gradient-to-b from-white to-[#f7faf8] flex flex-col z-50">
          <div className="flex items-center justify-between px-6 py-3 border-b bg-white/80">
            <div className="flex items-center gap-4">
              <button onClick={closeModal} className="p-2 rounded hover:bg-gray-100"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg></button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6ea87c] to-[#2f6b47] flex items-center justify-center text-white font-bold">{(myDepartment||'D').slice(0,1)}</div>
                <div>
                  <div className="font-extrabold text-black">{myDepartment || 'Department Messenger'}</div>
                  <div className="text-xs text-gray-500">{myDepartment ? `${(departmentChats[myDepartment]||[]).length} messages` : 'Select a department to begin'}</div>
                </div>
              </div>
            </div>
            {/* clear buttons removed per user request */}
          </div>

          <div className="flex-1 grid grid-cols-12 gap-6 p-6">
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
      )}

      {modal === 'setDept' && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-3">Set Your Department</h3>
            <div className="flex flex-col gap-3">
              {['Mathematics','Physics','ICT'].map(d => (
                <button key={d} onClick={()=>setMyDept(d)} className={`px-4 py-2 rounded ${myDepartment===d ? 'bg-[#2f6b47] text-white' : 'bg-gray-100 text-black'}`}>{d}</button>
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-3">
              <button onClick={closeModal} className="px-3 py-2 border rounded">Cancel</button>
              <button onClick={()=>{ closeModal(); openModal('deptChat'); }} className="px-3 py-2 bg-[#2f6b47] text-white rounded">Open Messenger</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
