import { NavLink } from "react-router-dom";

const NavBar = () => {
  const linkClass =
    "px-4 py-2 rounded-md font-semibold transition-colors duration-200";

  return (
    <nav className="bg-gray-900 border-b border-gray-700 mb-6">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-bold text-teal-400 hidden md:block">
          EmotionAI
        </h1>

        <div className="flex gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-teal-600 text-white`
                : `${linkClass} text-gray-300 hover:text-white hover:bg-gray-700`
            }
          >
            Tiempo Real
          </NavLink>

          <NavLink
            to="/photo"
            className={({ isActive }) =>
              isActive
                ? `${linkClass} bg-teal-600 text-white`
                : `${linkClass} text-gray-300 hover:text-white hover:bg-gray-700`
            }
          >
            Por Imagen
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
