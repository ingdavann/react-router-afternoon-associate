import { Outlet } from "react-router";
import NavbarComponent from "../components/navbar/NavbarComponent";

export default function Layout() {
  return (
    <>
      <NavbarComponent/>
      <h1>Welcome to the App</h1>
      <Outlet/>
    </>
  )
}
