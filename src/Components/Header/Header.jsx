import { NavLink } from "react-router";
import "../Header/Header.css"
const Header = () => {
    return (
        <div className="flex justify-between items-center mt-16">
            <h3 className="text-[#131313] font-bold text-3xl font-work">Book Vibe</h3>
            <nav>
                <ul className="text-lg text-[#131313CC] font-medium font-work flex gap-2">
                    <li><NavLink to="/" className={({isActive})=> isActive? 'navlinkActive' : "navlink"}>Home</NavLink></li>
                    <li><NavLink to="/listedBooks" className={({isActive})=> isActive? 'navlinkActive' : "navlink"}>Listed Books</NavLink></li>
                    <li><NavLink to="/pagesToRead" className={({isActive})=> isActive? 'navlinkActive' : "navlink"}>Pages To Read</NavLink></li>
                </ul>
            </nav>
            <div className="space-x-4">
                <button className="font-work text-lg font-medium text-white bg-[#23BE0A] rounded-lg px-8 py-4">Sign In</button>
                <button className="font-work text-lg font-medium text-white bg-[#59C6D2] rounded-lg px-8 py-4">Sign Up</button>
            </div>
        </div>
);
};

export default Header;