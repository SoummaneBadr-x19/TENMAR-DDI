import { useEffect, useState } from "react";
import axios from "axios";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';

const API_URL = "http://localhost:5163/api/dashboard"; 

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get(API_URL);
        console.log("Data fetched:", res.data);
        setData(res.data);
      } catch (err) {
        console.error("Error fetching dashboard:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Safety Check m-correcti (lowercase match m3a l-JSON dyal ASP.NET)
  if (!data || !data.counts || !data.tasks) {
    return <div className="alert alert-warning m-5">No data available. Check your API connectivity.</div>;
  }

  // Data mapping m-correcti
  const tasksChart = Object.keys(data.tasks).map(key => ({ name: key, value: data.tasks[key] }));

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark m-0">Tableau de Bord - Gestion DDI</h2>
        <span className="badge bg-white text-dark shadow-sm p-2 border">
          {new Date().toLocaleDateString('fr-FR')}
        </span>
      </div>

      {/* --- STAT CARDS --- */}
      <div className="row g-3 mb-4">
        {/* Focus on Total Projects */}
        <div className="col-md-6 col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="card-body p-4 border-start border-primary border-5">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted small text-uppercase fw-bold mb-1">Total Projects</p>
                  <h2 className="fw-bold mb-0">{data.counts.totalProjects}</h2>
                </div>
                <div className="bg-primary bg-opacity-10 p-3 rounded-circle text-primary">
                  <i className="bi bi-kanban fs-3"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Total Tasks Count */}
        <div className="col-md-6 col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="card-body p-4 border-start border-success border-5">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted small text-uppercase fw-bold mb-1">Total Tasks</p>
                  <h2 className="fw-bold mb-0">{data.counts.totalTasks}</h2>
                </div>
                <div className="bg-success bg-opacity-10 p-3 rounded-circle text-success">
                  <i className="bi bi-list-check fs-3"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* --- TASKS DISTRIBUTION CHART --- */}
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4">
              <h5 className="fw-bold mb-0 text-secondary">Suivi des Tasks par Statut</h5>
            </div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={tasksChart}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} />
                  <YAxis fontSize={12} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#f8f9fa'}} 
                    contentStyle={{borderRadius: '10px', border: 'none', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}} 
                  />
                  <Bar dataKey="value" fill="#0d6efd" radius={[6, 6, 0, 0]} barSize={45} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* --- PIE CHART (Summary) --- */}
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4">
              <h5 className="fw-bold mb-0 text-secondary">Répartition Globale</h5>
            </div>
            <div className="card-body d-flex flex-column align-items-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={tasksChart}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {tasksChart.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* --- DELAYED TASKS TABLE --- */}
        <div className="col-12 mt-4">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0 text-secondary">⚠️ Alertes : Tasks en Retard</h5>
              <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-3">
                {data.delayedTasks.length} Issues
              </span>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light text-secondary small text-uppercase">
                    <tr>
                      <th className="ps-4">Task Name</th>
                      <th>Project ID</th>
                      <th>Deadline</th>
                      <th className="text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.delayedTasks.map((task) => (
                      <tr key={task.id}>
                        <td className="ps-4 fw-bold text-dark">{task.titre}</td>
                        <td><span className="badge bg-light text-dark"># {task.projectId}</span></td>
                        <td className="text-danger fw-bold">{new Date(task.dateFinPrevue).toLocaleDateString('fr-FR')}</td>
                        <td className="text-center">
                           <span className="btn btn-sm btn-outline-danger py-0 px-3 disabled">Delayed</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { 
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
//   PieChart, Pie, Cell, Legend, AreaChart, Area 
// } from 'recharts';
// import { motion, AnimatePresence } from "framer-motion";
// import { LayoutDashboard, CheckCircle2, Clock, AlertCircle, Briefcase, Calendar } from "lucide-react";

// const API_URL = "http://localhost:5163/api/dashboard"; 

// export default function Dashboard() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Palette de couleurs Premium
//   const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
//   const GRADIENTS = {
//     projects: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
//     tasks: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
//     delayed: "linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)"
//   };

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const res = await axios.get(API_URL);
//         setData(res.data);
//       } catch (err) {
//         console.error("Error fetching dashboard:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDashboardData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
//         <div className="spinner-grow text-primary" role="status"></div>
//       </div>
//     );
//   }

//   if (!data) return null;

//   const tasksChart = Object.keys(data.tasks).map(key => ({ name: key, value: data.tasks[key] }));

//   return (
//     <div className="min-vh-100 py-4 px-3 px-md-5" style={{ backgroundColor: "#0f172a", color: "#f8fafc" }}>
      
//       {/* --- HEADER --- */}
//       <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
//         <motion.div 
//           initial={{ opacity: 0, x: -20 }} 
//           animate={{ opacity: 1, x: 0 }}
//         >
//           <h1 className="h3 fw-bold mb-1 d-flex align-items-center gap-2">
//             <LayoutDashboard className="text-primary" /> Tableau de Bord DDI
//           </h1>
//           <p className="text-muted mb-0">Analyse en temps réel de vos performances.</p>
//         </motion.div>
        
//         <motion.div 
//           initial={{ opacity: 0, x: 20 }} 
//           animate={{ opacity: 1, x: 0 }}
//           className="glass-card px-4 py-2 rounded-pill border border-secondary border-opacity-25 d-flex align-items-center gap-2"
//           style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}
//         >
//           <Calendar size={18} className="text-primary" />
//           <span className="fw-medium small">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
//         </motion.div>
//       </div>

//       {/* --- TOP STATS --- */}
//       <div className="row g-4 mb-5">
//         <StatCard title="Total Projects" value={data.counts.totalProjects} icon={<Briefcase />} grad={GRADIENTS.projects} delay={0.1} />
//         <StatCard title="Total Tasks" value={data.counts.totalTasks} icon={<CheckCircle2 />} grad={GRADIENTS.tasks} delay={0.2} />
//         <StatCard title="Delayed Alerts" value={data.delayedTasks.length} icon={<AlertCircle />} grad={GRADIENTS.delayed} delay={0.3} />
//       </div>

//       <div className="row g-4">
//         {/* --- MAIN CHART --- */}
//         <div className="col-lg-8">
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
//             className="h-100 p-4 rounded-4 shadow-lg border border-secondary border-opacity-10"
//             style={{ background: "rgba(30, 41, 59, 0.7)", backdropFilter: "blur(20px)" }}
//           >
//             <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
//                <Clock size={20} className="text-primary" /> Status Distribution
//             </h5>
//             <ResponsiveContainer width="100%" height={350}>
//               <BarChart data={tasksChart}>
//                 <defs>
//                   <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="0%" stopColor="#6366f1" stopOpacity={1}/>
//                     <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.6}/>
//                   </linearGradient>
//                 </defs>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
//                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
//                 <Tooltip 
//                   cursor={{fill: 'rgba(255,255,255,0.05)'}} 
//                   contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
//                 />
//                 <Bar dataKey="value" fill="url(#barGradient)" radius={[8, 8, 2, 2]} barSize={50} />
//               </BarChart>
//             </ResponsiveContainer>
//           </motion.div>
//         </div>

//         {/* --- PIE CHART --- */}
//         <div className="col-lg-4">
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
//             className="h-100 p-4 rounded-4 shadow-lg border border-secondary border-opacity-10 text-center"
//             style={{ background: "rgba(30, 41, 59, 0.7)", backdropFilter: "blur(20px)" }}
//           >
//             <h5 className="fw-bold mb-4">Résumé Global</h5>
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie data={tasksChart} innerRadius={70} outerRadius={100} paddingAngle={8} dataKey="value">
//                   {tasksChart.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//             <div className="mt-3 d-flex flex-wrap justify-content-center gap-2">
//                {tasksChart.map((entry, i) => (
//                  <span key={i} className="badge rounded-pill px-3 py-2" style={{backgroundColor: 'rgba(255,255,255,0.05)', color: COLORS[i % COLORS.length], border: `1px solid ${COLORS[i % COLORS.length]}44`}}>
//                    {entry.name}: {entry.value}
//                  </span>
//                ))}
//             </div>
//           </motion.div>
//         </div>

//         {/* --- TABLE: DELAYED TASKS --- */}
//         <div className="col-12 mt-2">
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
//             className="rounded-4 overflow-hidden shadow-lg border border-secondary border-opacity-10"
//             style={{ background: "rgba(30, 41, 59, 0.7)", backdropFilter: "blur(20px)" }}
//           >
//             <div className="p-4 d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-10">
//               <h5 className="fw-bold m-0 d-flex align-items-center gap-2">
//                 <AlertCircle className="text-danger" /> Tasks Critiques en Retard
//               </h5>
//               <div className="badge bg-danger bg-opacity-20 text-danger px-3 py-2 border border-danger border-opacity-25">
//                 {data.delayedTasks.length} Alertes
//               </div>
//             </div>
//             <div className="table-responsive">
//               <table className="table table-dark table-hover mb-0 align-middle">
//                 <thead className="small text-uppercase text-muted">
//                   <tr>
//                     <th className="ps-4 border-0 py-3">Task Name</th>
//                     <th className="border-0">Project</th>
//                     <th className="border-0 text-center">Deadline</th>
//                     <th className="border-0 text-end pe-4">Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {data.delayedTasks.map((task, idx) => (
//                     <motion.tr 
//                       key={task.id}
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       transition={{ delay: 0.7 + (idx * 0.1) }}
//                     >
//                       <td className="ps-4 py-3 fw-medium text-white">{task.titre}</td>
//                       <td><span className="badge bg-secondary bg-opacity-20 text-secondary border border-secondary border-opacity-25">#{task.projectId}</span></td>
//                       <td className="text-center text-danger fw-bold small">{new Date(task.dateFinPrevue).toLocaleDateString('fr-FR')}</td>
//                       <td className="text-end pe-4">
//                         <button className="btn btn-sm btn-outline-light rounded-pill px-3" style={{fontSize: '11px'}}>Détails</button>
//                       </td>
//                     </motion.tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Composant StatCard l-hrban
// function StatCard({ title, value, icon, grad, delay }) {
//   return (
//     <motion.div 
//       className="col-md-4"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay }}
//       whileHover={{ y: -5 }}
//     >
//       <div className="p-4 rounded-4 h-100 shadow-sm border border-white border-opacity-10" style={{ background: "rgba(30, 41, 59, 0.5)", backdropFilter: "blur(10px)" }}>
//         <div className="d-flex justify-content-between align-items-start">
//           <div>
//             <p className="text-muted text-uppercase small fw-bold mb-1 ls-wide" style={{ letterSpacing: '1px' }}>{title}</p>
//             <h2 className="display-6 fw-bold mb-0">{value}</h2>
//           </div>
//           <div className="p-3 rounded-4" style={{ background: grad, color: '#fff', boxShadow: '0 10px 20px -5px rgba(0,0,0,0.3)' }}>
//             {icon}
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }