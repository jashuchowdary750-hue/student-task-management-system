import { useEffect, useMemo, useState } from "react";
import { Check, Circle, ClipboardList, LogOut, Plus, Search, Trash2, X } from "lucide-react";
import api from "./api";

const messageFrom = (error) => error.response?.data?.message || "Something went wrong. Please try again.";
const dateLabel = (value) => value ? new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "No due date";

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      localStorage.setItem("taskflow_token", data.token); onAuth(data.user);
    } catch (err) { setError(messageFrom(err)); } finally { setBusy(false); }
  };
  return <main className="auth-wrap"><section className="auth-card">
    <div className="brand-mark"><ClipboardList size={25}/></div><p className="eyebrow">STUDENT PRODUCTIVITY</p>
    <h1>{mode === "login" ? "Welcome back." : "Create your account."}</h1>
    <p className="muted">Keep your assignments and goals moving forward.</p>
    <form onSubmit={submit}>
      {mode === "register" && <label>Your name<input required minLength="2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Jashwanth"/></label>}
      <label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
      <label>Password<input type="password" required minLength="8" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters"/></label>
      {error && <p className="error">{error}</p>}
      <button className="primary full" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</button>
    </form>
    <p className="switch">{mode === "login" ? "New to TaskFlow?" : "Already have an account?"} <button onClick={()=>{setMode(mode==="login"?"register":"login");setError("");}}>{mode==="login"?"Create account":"Sign in"}</button></p>
  </section></main>;
}

function TaskModal({ onClose, onSave }) {
  const [form, setForm] = useState({ title: "", description: "", priority: "Medium", dueDate: "" });
  const [error, setError] = useState("");
  const submit = async (e) => { e.preventDefault(); if (!form.title.trim()) return setError("Please enter a task title."); try { await onSave(form); onClose(); } catch (err) { setError(messageFrom(err)); } };
  return <div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="modal">
    <div className="modal-head"><div><p className="eyebrow">NEW ITEM</p><h2>Add a task</h2></div><button className="icon-btn" onClick={onClose}><X/></button></div>
    <form onSubmit={submit}><label>Task title<input autoFocus maxLength="100" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Complete Python assignment"/></label>
      <label>Description <span className="optional">Optional</span><textarea maxLength="500" rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Add a few details..."/></label>
      <div className="form-row"><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Due date<input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})}/></label></div>
      {error && <p className="error">{error}</p>}<button className="primary full">Save task</button>
    </form></section></div>;
}

function Dashboard({ user, onLogout }) {
  const [tasks,setTasks] = useState([]), [loading,setLoading] = useState(true), [error,setError] = useState("");
  const [filter,setFilter] = useState("All"), [query,setQuery] = useState(""), [showModal,setShowModal] = useState(false);
  const load = async () => { try { const {data}=await api.get("/tasks"); setTasks(data.tasks); setError(""); } catch(err){setError(messageFrom(err));} finally{setLoading(false);} };
  useEffect(()=>{load();},[]);
  const counts = useMemo(()=>({all:tasks.length,pending:tasks.filter(t=>t.status==="Pending").length,completed:tasks.filter(t=>t.status==="Completed").length}),[tasks]);
  const visible = tasks.filter(t=>(filter==="All"||t.status===filter)&&`${t.title} ${t.description}`.toLowerCase().includes(query.toLowerCase()));
  const addTask = async (form) => { await api.post("/tasks",form); await load(); };
  const toggle = async (task) => { try { const {data}=await api.patch(`/tasks/${task._id}`,{status:task.status==="Completed"?"Pending":"Completed"}); setTasks(prev=>prev.map(t=>t._id===task._id?data.task:t)); } catch(err){setError(messageFrom(err));} };
  const remove = async (id) => { if(!window.confirm("Delete this task?")) return; try{await api.delete(`/tasks/${id}`);setTasks(prev=>prev.filter(t=>t._id!==id));}catch(err){setError(messageFrom(err));} };
  return <div className="app-shell"><header className="topbar"><div className="brand"><span className="brand-mark small"><ClipboardList size={19}/></span><span>TaskFlow</span></div><div className="profile"><span className="avatar">{user.name?.charAt(0).toUpperCase()}</span><span className="profile-name">{user.name}</span><button className="icon-btn logout" title="Sign out" onClick={onLogout}><LogOut size={18}/></button></div></header>
    <main className="dashboard"><div className="welcome-row"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Good to see you, {user.name.split(" ")[0]}.</h1><p className="muted">A little progress each day adds up.</p></div><button className="primary add-button" onClick={()=>setShowModal(true)}><Plus size={18}/> Add task</button></div>
      <section className="stats"><div className="stat-card"><span className="stat-label">All tasks</span><strong>{counts.all}</strong><span className="stat-note">Your full task list</span></div><div className="stat-card"><span className="stat-label">To do</span><strong>{counts.pending}</strong><span className="stat-note">Still in progress</span></div><div className="stat-card"><span className="stat-label">Completed</span><strong>{counts.completed}</strong><span className="stat-note">Great work!</span></div></section>
      <section className="task-section"><div className="section-head"><div><h2>Your tasks</h2><p className="muted">Organise your day, one task at a time.</p></div><div className="search-box"><Search size={17}/><input aria-label="Search tasks" placeholder="Search tasks..." value={query} onChange={e=>setQuery(e.target.value)}/></div></div>
        <div className="filters">{["All","Pending","Completed"].map(f=><button key={f} className={filter===f?"filter active":"filter"} onClick={()=>setFilter(f)}>{f}{f==="All"?` (${counts.all})`:f==="Pending"?` (${counts.pending})`:` (${counts.completed})`}</button>)}</div>
        {error && <p className="error banner">{error}</p>}
        {loading ? <div className="empty">Loading your tasks...</div> : visible.length===0 ? <div className="empty"><div className="empty-icon"><ClipboardList size={25}/></div><h3>{query?"No matching tasks":"Nothing here yet"}</h3><p>{query?"Try a different search.":"Add your first task and make a start."}</p>{!query&&<button className="secondary" onClick={()=>setShowModal(true)}><Plus size={16}/> Create a task</button>}</div> :
          <div className="task-list">{visible.map(task=><article className={`task-card ${task.status==="Completed"?"is-done":""}`} key={task._id}><button className="check-btn" aria-label="Toggle task completion" onClick={()=>toggle(task)}>{task.status==="Completed"?<Check size={17}/>:<Circle size={19}/>}</button><div className="task-content"><h3>{task.title}</h3>{task.description&&<p>{task.description}</p>}<div className="task-meta"><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority} priority</span><span>{dateLabel(task.dueDate)}</span></div></div><button className="icon-btn delete-btn" title="Delete task" onClick={()=>remove(task._id)}><Trash2 size={17}/></button></article>)}</div>}
      </section><footer>TaskFlow · Built with the MERN stack</footer>
    </main>{showModal&&<TaskModal onClose={()=>setShowModal(false)} onSave={addTask}/>}</div>;
}

export default function App() {
  const [user,setUser]=useState(null),[checking,setChecking]=useState(true);
  useEffect(()=>{const token=localStorage.getItem("taskflow_token");if(!token){setChecking(false);return;}api.get("/auth/me").then(({data})=>setUser(data.user)).catch(()=>localStorage.removeItem("taskflow_token")).finally(()=>setChecking(false));},[]);
  const logout=()=>{localStorage.removeItem("taskflow_token");setUser(null);};
  if(checking)return <div className="loading-screen">Loading TaskFlow...</div>;
  return user?<Dashboard user={user} onLogout={logout}/>:<AuthScreen onAuth={setUser}/>;
}