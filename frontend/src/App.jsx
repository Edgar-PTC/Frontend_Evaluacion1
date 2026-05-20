import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, Link  } from "react-router-dom";

//Importar Nav
import NavBar from "./components/NavBar";

//Importar Paginas
import Home from "./pages/Home";
import Login from "./pages/Login";
import Foro from "./pages/Foro";

const NavLayout = () => {
  return (
    <div className="flex flex-row">
      <NavBar />
      <Outlet />
    </div>
  )
}

const OnlyLayout = () => {
  return (
    <Outlet />
  )
}

const App = () => {
  return(
    <Router>
      <Routes>
        <Route element={<NavLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/foro" element={<Foro />} />
        </Route>
        <Route element={<OnlyLayout />}>
          <Route path="/" element={<Login />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App;