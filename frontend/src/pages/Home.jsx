import { React, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate()
    
    useEffect(() => {
        const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
        if (token) {
        navigate('/home')
        }
    }, [navigate])

    return(
        <div className="h-screen w-screen flex flex-col gap-10 items-center justify-center">
            <h1 className="text-center text-5xl" style={{color: "var(--blue_2F26A7)"}}>BIENVENIDO A <br /> LA TIENDITA DEL PROFE</h1>
            <p className="text-2xl text-center">Este es un espacio seguro para que puedas poner tus comentarios.</p>
            <Link to="/foro" className="w-1/5 flex items-center text-white justify-center rounded-xl text-center h-10" style={{backgroundColor: "var(--blue_5F8BBE)"}}>Ir al foro</Link>
        </div>
    )
}

export default Home;