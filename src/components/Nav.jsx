import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Close } from '@mui/icons-material';
import { Menu } from '@mui/material';

function Nav(){
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()
    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/')
    }

    const [users, setUser] = useState([])
    const fetchUser = () => {
        const token = localStorage.getItem('token')
        fetch('http://localhost:3000/data/users', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        .then((res) => {
            if(res.status === 403){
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

    return (
        <div>
            <div className="p-4 grid grid-cols-2 gap-2 border-b-2">
                <div className="flex gap-2">
                    <div className="font-bold">Logo</div>
                    <div className='flex gap-2 max-sm:hidden'>
                        <Link to='/booking' className={window.location.pathname === '/booking' ? 'underline underline-offset-4' : 'none'}><div>Booking</div></Link>
                        <Link to='/booking/user' className={window.location.pathname === '/booking/user' ? 'underline underline-offset-4' : 'none'}><div>Jadwal Anda</div></Link>
                    </div>
                </div>
                <div className='flex flex-row-reverse md:hidden'>
                    <button onClick={() => setOpen(!open)}>{open ? <CloseIcon/> : <MenuIcon/>}</button>
                </div>
                {open && (
                    <div className='md:hidden'>
                        <Link to='/booking' className={window.location.pathname === '/booking' ? 'underline underline-offset-4' : 'none'}><div>Booking</div></Link>
                        <Link to='/booking/user' className={window.location.pathname === '/booking/user' ? 'underline underline-offset-4' : 'none'}><div>Jadwal Anda</div></Link>
                    </div>
                )}
                <div className="flex flex-row-reverse gap-2 items-center max-sm:hidden">
                    <button onClick={() => handleLogout()}><ExitToAppIcon /></button>
                    {users.map(user => (
                        <div key={user.id} className='flex'>
                            <h1>{user.nama_users}</h1>
                            <PersonIcon />
                        </div>
                    ))}
                </div>
                {open && (
                    <div className='flex flex-row-reverse items-center gap-2 md:hidden'>
                        <button onClick={() => handleLogout()}><ExitToAppIcon /></button>
                        {users.map(user => (
                            <div key={user.id} className='flex'>
                                <h1>{user.nama_users}</h1>
                                <PersonIcon />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Nav;