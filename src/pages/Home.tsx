import { NavLink, Outlet } from "react-router-dom";

const Home = () => {
    return (
        <div className="p-5">

            <nav className="flex p-6 justify-center gap-5">
                <NavLink 
                    to="current" 
                    className={({ isActive }) => isActive ? "text-blue-600 font-bold" : ""}
                >
                    My Current Location
                </NavLink>

                <NavLink 
                    to="fiveDayForecast" 
                    className={({ isActive }) => isActive ? "text-blue-600 font-bold" : ""}
                >
                    Five Day Forecast
                </NavLink>
            </nav>

            <Outlet />
        </div>
    );
};

export default Home;