import { Outlet, useNavigate } from "react-router-dom";

export default function HomeLayout() {

  const navigate = useNavigate();


  return (
    <div>
      <header>
        <nav>
          <ul className="flex justify-center space-x-4 p-4 bg-gray-800 text-white">
            <li className="hover:bg-gray-700 rounded p-2">
              <button onClick={() => navigate("/")}>Home</button>
            </li>
            <li className="hover:bg-gray-700 rounded p-2">
              <button onClick={() => navigate("/pdf")}>PDF Test</button>
            </li>
           
          </ul>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
