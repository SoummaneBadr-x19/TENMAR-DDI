// // import { BrowserRouter } from "react-router-dom";
// import Navbar from "./components/layout/Navbar.js";
// import { BrowserRouter as Router } from "react-router-dom";
// import Sidebar from "./components/layout/Sidebar"; // Import wahed safi
// import AppRoutes from "./routes/AppRoutes";
// import "./App.css";

// function App() {
//   return (
//     <Router>
//       <div className="app-container">
//         <Sidebar />
//         <main className="main-content">
//           <AppRoutes />
//         </main>
//       </div>
//     </Router>
//   );
// }

// export default App;
import Navbar from "./components/layout/Navbar.js";
import { BrowserRouter as Router, useLocation } from "react-router-dom"; // Zid useLocation hna
import Sidebar from "./components/layout/Sidebar"; 
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

// Khassna n-diro wahed l-component west l-Router bach useLocation t-khdem
function AppContent() {
  const location = useLocation();
  
  // Hna t-goulih: ila kant l-path hiya '/' (li fiha login), hideSidebar ghadi tkoun true
  const hideSidebar = location.pathname === "/"; 

  return (
    <div className="app-container">
      {/* Ila makntich f login (hideSidebar false), affichi Sidebar */}
      {!hideSidebar && <Sidebar />}
      
      <main className="main-content">
        <AppRoutes />
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;