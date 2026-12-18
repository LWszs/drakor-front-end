import { Outlet } from "react-router";
import MainHeader from "../MainHeader";

function MainLayout(){

    return(

        <div>

            <MainHeader/>

            <Outlet/>

        </div>

    );

}

export default MainLayout;