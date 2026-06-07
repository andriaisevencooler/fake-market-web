import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function Navbar() {
    const {user} = useAuth();

    return (
        <nav className="w-[full] h-[8.5%] p-5 flex justify-between bg-green-600 border-b-3 border-white">
            <Link to={"/"}><button className="p-2 border-3 border-black rounded-lg cursor-pointer bg-lime-400">Home</button></Link>

            {user && (
                <Link to={'/cart'}><button className="p-2 border-3 border-black rounded-lg cursor-pointer bg-lime-400">Your cart</button></Link>
            )}

            {user ? (
                <>
                    <Link to={'/profile'}><button className="p-2 border-2 border-black rounded-lg cursor-pointer bg-lime-400">Profile</button></Link>
                    <Link to={'/add-product'}><button className="p-2 border-3 border-black rounded-lg cursor-pointer bg-lime-400">Add your product</button></Link>
                </>
            ) : (
                <>
                    <Link to={"/register"}><button className="p-2 border-2 border-black rounded-lg cursor-pointer bg-lime-400">Register</button></Link>
                    <Link to={"/login"}><button className="p-2 border-3 border-black rounded-lg cursor-pointer bg-lime-400 ">Login</button></Link>
                </>
            )}
        </nav>
    )
}