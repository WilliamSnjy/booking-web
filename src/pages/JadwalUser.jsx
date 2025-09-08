import { useEffect, useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import dayjs from "dayjs";
import 'dayjs/locale/id'
import Nav from '../components/Nav'

const API = import.meta.env.VITE_API_URL

function JadwalUser(){
    const navigate = useNavigate()
    const [users, setUser] = useState([])

    const fetchUser = () => {
        const token = localStorage.getItem('token')
        fetch(`${API}/data/jadwal/user`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        .then((res) => {
            if(res.status == 403){
                navigate('/')
            }
            return res.json()
        })
        .then((data) => {
            setUser(data.payload.data.rows)
        })
    }

    useEffect(() => {
        fetchUser()
    }, [])

    const now = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
    const todayDate = users.filter((user) => user.tanggal_booking >= now)

    return (
        <div>
            <Nav />
            <div className="grid grid-cols-5 gap-2 p-2 max-md:grid-cols-3 max-sm:text-sm">
                {todayDate.map((user) => (
                    <ul key={user.id} className="p-2 bg-[#EEEEEE]">
                        <li>Nama: {user.nama_booking}</li>
                        <li>Tanggal: {dayjs(user.tanggal_booking).locale('id').format('D MMMM YYYY')}</li>
                        <li>Jam: {user.jam_mulai} - {user.jam_selesai}</li>
                        <li className="p-2 bg-green-200 hover:bg-green-300 w-fit"><Link to={`/booking/reschedule/${user.id}`}>Reschedule</Link></li>
                    </ul>
                ))}
            </div>
        </div>
    )
}

export default JadwalUser;