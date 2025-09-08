import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom";
import ModalBox from '../components/ModalBox'

const API = import.meta.env.VITE_API_URL

function RescheduleJadwal(){
    const navigate = useNavigate()
    const {id} = useParams()
    const [tanggal, setTanggal] = useState('')
    const [error, setError] = useState('')
    const [jadwal, setJadwal] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [form, setForm] = useState({jadwal_id: '', nama_booking: '', no_hp: '', is_taken: false})

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm({...form, [name]: name === 'jadwal_id' ? parseInt(value) : value})
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(form)
        const token = localStorage.getItem('token')
        fetch(`${API}/data/edit/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(form)
        })
        .then((res) => {
            return res.json()
        })
        .then(() => {
            setShowModal(true)
            setTimeout(() => {
                navigate('/booking/user')
            }, 2000)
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
            <div className="flex flex-col m-12">
                <div className="flex justify-center items-center flex-col">
                    <form className="flex justify-center items-center flex-col" onSubmit={handleSubmit}>
                        <div className="flex gap-4 border-b-2 p-4 w-fit border-gray-200 max-sm:flex-col">
                            <input type="text" id="nama_users" className="border p-2 w-64" placeholder="Nama Booking" name="nama_booking" onChange={handleChange}/>                            
                            <input type="text" id="nohp" className="border p-2 w-64" placeholder="No HP" name="no_hp" onChange={handleChange}/>
                            <input type="date" className="border p-2 w-64" value={tanggal} onChange={(e) => setTanggal(e.target.value)} id="jadwal"/>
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
                        <button type="submit" className="p-2 text-white bg-[#000000] mt-2">Update</button>
                    </form>
                </div>
            </div>
            {showModal && (
                <ModalBox text={'Reschedule Berhasil'}/>
            )}
        </div>
    )
}

export default RescheduleJadwal