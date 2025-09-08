import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav";

const API = import.meta.env.VITE_API_URL

function LandingPage(){
    const navigate = useNavigate();
    const [tanggal, setTanggal] = useState('')
    const [error, setError] = useState('')
    const [jadwal, setJadwal] = useState([])
    const [form, setForm] = useState({jadwal_id: '', nama_booking: '', no_hp: '', is_taken: false})

    const handleChange = e => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = e => {
        e.preventDefault()
        const token = localStorage.getItem('token')
        console.log(form)
        fetch(`${API}/data/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(form)
        })
        .then((res) => {
            if(res.status == 403){
                navigate('/')
            }
            return res.json()
        })
        .then((data) => {
            window.location.href = data.payload.data.SnapUrl
        })
    }

    const handleTanggal = () => {
        const now = new Date().toISOString().split('T')[0];
        const token = localStorage.getItem('token')
        if(tanggal < now){
            alert('tanggal tidak boleh kurang dari hari ini');
            return;
        }

        fetch(`${API}/data/booking?tanggal_booking=${tanggal}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        .then((res) => {
            if(res.status === 403){
                navigate('/')
                return
            }else if(res.status === 204){
                setError('jadwal sudah penuh')
                return
            }
            return res.json()
        })
        .then((data) => {
            if(!data){
                setJadwal([])
                return
            }
            setError('')
            setJadwal(data.payload.data.rows)
        })
    }

    return (
        <div>
            <Nav />
            <div className="flex flex-col m-12">
                <div className="flex justify-center items-center flex-col">
                    <form className="flex justify-center items-center flex-col">
                        <div className="flex max-sm:flex-col gap-4 border-b-2 p-4 w-fit border-gray-200">
                            <input type="text" id="nama_users" className="border p-2 w-64" placeholder="Nama Booking" name="nama_booking" onChange={handleChange} required/>
                            <input type="text" id="nohp" className="border p-2 w-64" placeholder="No HP" name="no_hp" onChange={handleChange} required/>
                            <input type="date" className="border p-2 w-64" value={tanggal} onChange={(e) => setTanggal(e.target.value)} id="jadwal" required/>
                            <button type="button" onClick={handleTanggal} className="p-2 bg-[#000000] text-white">Cari jadwal</button>
                        </div>
                        {error && (
                            <p className="text-red-500">{error}</p>
                        )}
                        {jadwal.map((data) => (
                            <div key={data.id}>
                                <input
                                type="radio"
                                name="jadwal_id"
                                value={data.id}
                                onChange={handleChange}
                                required
                                />
                                <label>{data.jam_mulai} - {data.jam_selesai}</label>
                            </div>
                        ))}
                        <button type="button" onClick={handleSubmit} className="p-2 text-white bg-[#000000] mt-2">Booking</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default LandingPage;