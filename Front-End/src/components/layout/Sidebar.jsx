import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  UserCircle, 
  Lightbulb, 
  FolderKanban, 
  Users2, 
  CheckSquare,
  LogOut
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. N-mshou l-Token bach l-app t-3ref bli l-user logout
    localStorage.removeItem("token");
    
    // 2. N-khwiw l-localStorage kamel (session, roles...)
    localStorage.clear(); 

    // 3. N-diweh l-path "/" hit houwa li fih l-Login f AppRoutes.jsx dyalk
    navigate("/");
    
    // 4. Refresh l-app bach l-PrivateRoute t-hbes l-access l-pages l-khrin
    window.location.reload();
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Projects", path: "/projects", icon: <FolderKanban size={20} /> },
    { name: "Tasks", path: "/tasks", icon: <CheckSquare size={20} /> },
    { name: "Ideas", path: "/ideas", icon: <Lightbulb size={20} /> },
    { name: "Resources", path: "/resources", icon: <Users2 size={20} /> },
    { name: "Requesters", path: "/requesters", icon: <UserCircle size={20} /> },
  ];

  return (
    <div className="d-flex flex-column p-3 text-white shadow-lg" 
         style={{ 
           width: "250px", 
           height: "100vh", 
           background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
           position: "fixed",
           left: 0,
           top: 0,
           zIndex: 1000 // Bach dima t-bqa l-sidebar l-foq
         }}>
      
      {/* --- LOGO / TITLE --- */}
      <div className="d-flex align-items-center mb-4 mt-2 px-2">
        <div className="bg-primary p-2 rounded-3 me-2 shadow-sm">
           <FolderKanban className="text-white" size={24} />
        </div>
        <span className="fs-5 fw-bold tracking-tight">Gestion DDI TENMAR</span>
      </div>

      <hr className="opacity-20 mb-4" />

      {/* --- MENU LINKS --- */}
      <ul className="nav nav-pills flex-column mb-auto gap-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={item.name}>
              <Link 
                to={item.path} 
                className={`nav-link d-flex align-items-center gap-3 px-3 py-3 rounded-3 transition-all ${
                  isActive 
                    ? "bg-primary text-white shadow" 
                    : "text-secondary hover-sidebar text-white-50"
                }`}
                style={{ transition: "0.3s ease" }}
              >
                <span className={isActive ? "text-white" : "text-primary"}>
                  {item.icon}
                </span>
                <span className="fw-medium">{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* --- USER / LOGOUT --- */}
      <hr className="opacity-20" />
      <div className="px-2 pb-2">
        <button 
          onClick={handleLogout}
          className="btn btn-link text-white-50 text-decoration-none d-flex align-items-center gap-2 p-0 hover-danger w-100"
          style={{ cursor: 'pointer' }}
        >
          <LogOut size={18} />
          <span className="fw-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}