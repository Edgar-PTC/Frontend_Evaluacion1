import { React, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Alert from "../components/Alert";
import Card from "../components/Cards";
import ModalPosts from "../components/Modal_Posts";

const Foro = () => {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate()
    const [Show, setShow] = useState(true)
    const [ShowModal, setShowModal] = useState(true)
    const [error, setError] = useState('')
    const [color, setColor] = useState('#fffffff')
    const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')

    const fetchPosts = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');
            if (!response.ok) {
                throw new Error('Error al cargar los posts')
            }
            const data = await response.json();
            setPosts(data);
        } catch (err) {
            console.error("Error en el servidor: ", err)
            setShow(false);
            setError('Error en la conexion con el servidor.')
            setColor('var(--Red)');
        } finally {
            setTimeout(() => {
                setShow(true);
            }, 3000);
        }
    }

    useEffect(() => {
        const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
        if (!token) {
            navigate('/')
        }

        fetchPosts();
    }, [navigate, token])

    const DeletePost = async (id) => {
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: 'DELETE'
            })
            if (!response.ok) {
                setShow(false);
                setError('No se encontro el producto.')
                setColor('var(--Red)');
            }

            setShow(false);
            setError('Producto eliminado exitosamente')
            setColor('var(--Green)');
            await fetchPosts();
        } catch (err) {
           console.error("Error en el servidor: ", err)
            setShow(false);
            setError('Error en la conexion con el servidor.')
            setColor('var(--Red)');
        } finally {
            setTimeout(() => {
                setShow(true);
            }, 3000);
        }
    }

    return(
        <div className="w-screen h-screen p-10">
            <div className="flex items-center w-full h-1/12 justify-end">
                <button onClick={() => setShowModal(false)} className="w-1/7 h-3/4 rounded-2xl text-white text-lg text-center" style={{backgroundColor: "var(--blue_5F8BBE)"}}>Agregar comentario</button>
            </div>
            <div className="grid items-start w-full h-11/12 gap-2 p-10 grid-cols-5 justify-center">
                <Card datas={posts} deleteComment={DeletePost}/>
            </div>
            <Alert Show={Show} message={error} color={color} />
            <ModalPosts showModal={ShowModal} />
        </div>
    )
}

export default Foro;