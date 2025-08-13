import { Link, useNavigate, NavLink } from "react-router-dom";
import { User, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import img from "../assets/logo.jfif";
import { TiThMenu } from "react-icons/ti";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem("user");
      if (!storedUser) {
        setUser(null);
        navigate("/");
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={img} alt="Logo" className="h-10 w-10 rounded-full" />
          <h1 className="text-2xl font-extrabold">TerraSmart</h1>
        </div>
        {/* Icône utilisateur à droite si pas connecté */}
        <div className="flex space-x-5">
          {!user && (
            <Link to="/">
              <User className="cursor-pointer hover:text-yellow-300 transition duration-300" />
            </Link>
          )}
        </div>
        {/* Bouton menu burger visible uniquement sur mobile */}
        {user && (
          <button
            className="md:hidden text-white text-3xl"
            onClick={() => setVisible(true)}
            aria-label="Ouvrir le menu"
          >
            <TiThMenu />
          </button>
        )}
      </div>

      {/* Menu principal visible uniquement sur desktop */}
      {user && (
        <div className="bg-black py-4 relative hidden md:block">
          <div className="container mx-auto flex justify-center space-x-16">
            <NavLink to="/home" className="flex flex-col items-center gap-1">Accueil</NavLink>
            <NavLink to="/prediction" className="flex flex-col items-center gap-1">Prédiction</NavLink>
            <NavLink to="/simulation" className="flex flex-col items-center gap-1">Simulation</NavLink>
            <NavLink to="/analyse" className="flex flex-col items-center gap-1">Analyse</NavLink>
            <NavLink to="/alerts" className="flex flex-col items-center gap-1">Alertes</NavLink>
          </div>
          {/* Bouton déconnexion en bas à droite */}
          <p
            onClick={handleLogout}
            className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-2 hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
            style={{ minWidth: 0 }}
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Déconnexion</span>
          </p>
        </div>
      )}

      {/* Sidebar menu pour mobile */}
      {user && (
        <div
          className={`fixed inset-0 z-50 bg-black bg-opacity-40 transition-all duration-300 ${
            visible ? "block" : "hidden"
          } md:hidden`}
        >
          <div className={`absolute top-0 right-0 h-full bg-white w-64 shadow-lg transition-transform duration-300 ${
            visible ? "translate-x-0" : "translate-x-full"
          }`}>
            <div className="flex flex-col text-gray-600">
              <div onClick={() => setVisible(false)} className="flex items-center gap-4 p-3 cursor-pointer">
                <TiThMenu className="h-4 rotate-180" />
                <p>Fermer</p>
              </div>
              <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/home">Accueil</NavLink>
              <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/prediction">Prédiction</NavLink>
              <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/simulation">Simulation</NavLink>
              <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/analyse">Analyse</NavLink>
              <NavLink onClick={() => setVisible(false)} className="py-2 pl-6 border" to="/alerts">Alertes</NavLink>
              <button
                onClick={() => {
                  setVisible(false);
                  handleLogout();
                }}
                className="flex items-center gap-2 text-red-700 px-6 py-3 mt-4 border-t"
              >
                <LogOut className="w-5 h-5" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
