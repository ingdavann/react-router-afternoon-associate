import { Outlet } from "react-router";
import NavbarComponent from "../components/navbar/NavbarComponent";

export default function Layout() {
  return (
    <>
      <NavbarComponent/>
      <Outlet/>
    </>
  )
}
