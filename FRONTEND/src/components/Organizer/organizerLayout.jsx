import { Outlet } from "react-router-dom";
import OrganizerHeader from "./OrganizerHeader";
import Footer from "../layouts/Footer";

export default function OrganizerLayout(){


    return(
        <>
        <OrganizerHeader></OrganizerHeader>
        <Outlet></Outlet>
        <Footer></Footer>

        

        </>
    )
}