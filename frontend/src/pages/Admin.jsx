import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import '../CSS/styles.css';
import { Outlet } from "react-router-dom";

export default function Admin(){
  return (
    <div className="d-flex">
      <Sidebar/>
      <div className="flex-grow-1">
        <Topbar/>
        <div className="container-fluid py-3">
          <Outlet />
        </div>
      </div>
    </div>
  );
}