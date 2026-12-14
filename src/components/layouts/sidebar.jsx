import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../../assets/images/gc.webp";

function Sidebar() {
  const navigate = useNavigate();

  const linkStyle = ({ isActive }) =>
    `block p-3 rounded-lg ${
      isActive
        ? "bg-[#713642] text-[#E6CDA8]"
        : "text-[#3F3436] hover:bg-[#E8A0A8]"
    }`;

  return (
    <div className="w-60 min-h-screen bg-[#FCE8E4] shadow-md p-5">

      <h1 className="text-2xl font-bold text-pink-500 mb-10">
        <img src={Logo} alt="GlowCart"/>
      </h1>

      <nav className="flex flex-col gap-3">

        <NavLink to="/product" className={linkStyle}>
          🛍 Product
        </NavLink>

        <NavLink to="/order" className={linkStyle}>
          📦 Order
        </NavLink>

        <NavLink to="/dashboard" className={linkStyle}>
          📊 Dashboard
        </NavLink>
       
       

      </nav>
    </div>
  );
}

export default Sidebar;