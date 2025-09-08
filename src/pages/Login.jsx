import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import ModalBox from '../components/ModalBox'

const API = import.meta.env.VITE_API_URL

function Login(){
    const [form,setForm] = useState('');
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false)

    const handleChange = e => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = e => {
        e.preventDefault();

        fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(form)
        })
        .then((res) => {
            return res.json()
        })
        .then((data) => {
            if(data.payload.data.token){
                setShowModal(true)
                setTimeout(() => {
                    navigate('/booking')
                }, 2000)
                localStorage.setItem('token', data.payload.data.token)
            }else {
                console.error('login gagal')
            }
        })
    }

    return (
        <div>
            <div className="grid md:grid-cols-2 h-dvh bg-[#F8F8F8]">
                <div className="p-2 flex flex-col gap-4 justify-center items-center rounded-lg">
                    <div className="flex flex-col items-center">
                        <h1 className="text-4xl font-bold">Welcome to</h1>
                        <p className="text-gray-400">you can login here</p>
                    </div>
                    <form className="flex flex-col mt-2 gap-2" onSubmit={handleSubmit}>
                        <div className="flex flex-col">
                            <label className="" htmlFor="username">Username</label>
                            <input className="px-2 py-1 w-72 border" type="text" id="username" placeholder="Enter your username" name="nama_users" onChange={handleChange}/>
                        </div>
                        <div className="flex flex-col">
                            <label className="" htmlFor="password">Password</label>
                            <input className="px-2 py-1 w-72 border" type="password" id="password" placeholder="●●●●●●●●●" name="password_users"  onChange={handleChange}/>
                        </div>
                        <button className="mt-2 bg-[#000000] p-2 text-white" type="submit">Sign In</button>
                    </form>
                    <p className="text-sm mt-2">don't have account?
                        <Link to='/register' className="hover:text-[#FF4F4F] font-bold"> Sign Up</Link>
                    </p>
                </div>
                <img src="https://asset.kompas.com/crops/YeQM28oqVU83Gt7IDNlE3I98ZqY=/0x0:1000x667/750x500/data/photo/2024/01/17/65a7dd5137de3.jpg" alt="" className="hidden md:block bg-cover h-full"/>
            </div>
            {showModal && (
                <ModalBox text={'Login Berhasil'}/>
            )}
        </div>
    )
}

export default Login