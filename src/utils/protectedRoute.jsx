import { Navigate } from "react-router-dom";

function ProtectedRoute({children}){
    const token = localStorage.getItem('token')

    if(!token){
        console.warn('harus login terlebih dahulu')
        return <Navigate to='/' />
    }

    return children
}

export default ProtectedRoute