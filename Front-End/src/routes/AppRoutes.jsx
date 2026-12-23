import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Requesters from "../pages/Requesters";
import Ideas from "../pages/Ideas";
import Projects from "../pages/Projects";
import Resources from "../pages/Resources";
import Tasks from "../pages/Tasks";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes(){
  return(
    <Routes>
      {/* Zt had l-line bach ila mchiti l /login nichan t-khdem. 
          Daba "/" w "/login" b-jouj ghadi ydiwk l-nefs l-blasa (Login Page).
      */}
      <Route path="/" element={<Login/>}/>
      <Route path="/login" element={<Login/>}/>

      <Route path="/dashboard" element={
        <PrivateRoute><Dashboard/></PrivateRoute>
      }/>
      
      <Route path="/projects" element={
        <PrivateRoute><Projects/></PrivateRoute>
      }/>
      
      <Route path="/tasks" element={
        <PrivateRoute><Tasks/></PrivateRoute>
      }/>
      
      <Route path="/ideas" element={
        <PrivateRoute><Ideas/></PrivateRoute>
      }/>
      
      <Route path="/resources" element={
        <PrivateRoute><Resources/></PrivateRoute>
      }/>
      
      <Route path="/requesters" element={
        <PrivateRoute><Requesters/></PrivateRoute>
      }/>

      {/* Optionnel: Ila l-user ktab chi path ghalat, y-reddou l-Login
      */}
      <Route path="*" element={<Login />} />
    </Routes>
  );
}