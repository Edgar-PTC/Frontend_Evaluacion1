import { React, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Alert from "../components/Alert";

const users = [
  {
    id: 1,
    email: 'john@gmail.com',
    username: 'johnd',
    password: 'm38rmF$'
  },
  {
    id: 2,
    email: 'morrison@gmail.com',
    username: 'mor_2314',
    password: '83r5^_'
  },
  {
    id: 3,
    email: 'kevin@gmail.com',
    username: 'kevinryan',
    password: 'kev02937@'
  }
]

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [Show, setShow] = useState(true)
    const [error, setError] = useState('')
    const [color, setColor] = useState('#fffffff')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken')
        if (token) {
            navigate('/home')
        }
    }, [navigate])

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim() || !password) {
            setShow(false);
            setError('Por favor completa email y contraseña.')
            setColor('var(--Red)');
            return
        }

        setLoading(true);
        try {
            // Busca en la lista local de usuarios el email y contraseña ingresados.
            const user = users.find(
                (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
            )

            if (!user) {
                setShow(false);
                setError('Email o contraseña incorrectos.')
                setColor('var(--Red)');
                return
            }

            // Se genera un token falso para simular autenticación.
            const token = `token-${user.id}-${Date.now()}`
            const storage = localStorage;
            storage.setItem('fakestore_token', token)
            storage.setItem('fakestore_user', user.username)
            storage.setItem('fakestore_email', user.email)

            setShow(false);
            setError('Inicio de sesión exitoso.')
            setColor('var(--Green)');

            setTimeout(() => {
                navigate('/home')
            }, 3500);
        } catch (error) {
            setError("Error con el servidor, por favor intenta nuevamente.")
            setColor('var(--Red)');
            console.error('Error en Login:', error)
        } finally {
            setLoading(false);
            setTimeout(() => {
                setShow(true);
            }, 3000);
        }
    }

    return(
        <div className="h-screen w-screen flex items-center justify-center" style={{backgroundColor: "var(--blue_5F8BBE)"}}>
            <div className="h-1/2 w-1/2 rounded-4xl bg-white/60 flex flex-col items-center justify-center py-20 px-20">
                <h1 className="text-4xl font-bold text-center mb-8" style={{color: "var(--blue_2F26A7)"}}>LOGIN</h1>
                <form onSubmit={handleSubmit} className="flex flex-col items-start gap-10 h-full w-full px-20">
                    <div className="flex flex-col items-start justify-between h-15 w-full">
                        <label htmlFor="email" className="px-3 py-2 text-lg">Correo Electronico</label>
                        <input
                            type="email"
                            placeholder="correo_electronico@gmail.com"
                            id="email"
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-white w-full px-5 py-2 rounded-xl text-xl"
                        />
                    </div>
                    <div className="flex flex-col items-start justify-between h-15 w-full">
                        <label htmlFor="password" className="px-3 py-2 text-lg">Contraseña</label>
                        <input
                            type="password"
                            placeholder="---------------"
                            id="password"
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-white w-full px-5 py-2 rounded-xl text-xl"
                        />
                    </div>
                    <div className="flex flex-col items-center justify-center h-15 w-full">
                        <button
                            className="cursor-pointer w-60 h-10 rounded-2xl text-white text-xl"
                            style={{backgroundColor: "var(--blue_5F8BBE)"}}
                            type="submit"
                        >
                            {loading? "Ingresando" : "Iniciar sesion"}
                        </button>
                    </div>
                </form>
            </div>
            <Alert Show={Show} message={error} color={color} />
        </div>
    )
}

export default Login;