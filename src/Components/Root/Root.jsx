import { Outlet } from "react-router";
import Header from "../Header/Header";

const Root = () => {
    return (
        <div className="mx-32">
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;