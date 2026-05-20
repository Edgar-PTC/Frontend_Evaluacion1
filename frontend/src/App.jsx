import { BrowserRouter as Router, Routes, Route, Navigate, Outlet  } from "react-router-dom";

//Importar Nav
import NavBar from "./components/NavBar";

//Importar Paginas
import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";

const NavLayout = () => {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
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
          <Route path="/products" element={<Products />} />
        </Route>
        <Route element={<OnlyLayout />}>
          <Route path="/" element={<Login />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App;