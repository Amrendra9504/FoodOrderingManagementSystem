import React, { useState } from 'react'
import {FaUser, FaLock, FaSignInAlt} from 'react-icons/fa'
import '../styles/admin.css'
import {toast, ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const AdminLogin = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')


    const handleLogin = async (e) => {
        e.preventDefault()
        const response = await fetch('http://localhost:8000/api/admin-login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({username, password})
        })

        const data = await response.json();
        if(response.status === 200){
            toast.success(data.message);
            localStorage.setItem("adminUser", username)
            setTimeout(() => {
                window.location.href = '/admin-dashboard';
            }, 2000);
            
        }else{
            toast.error(data.message)
        }
    }

  return (
    
    <div className='d-flex justify-content-center align-items-center vh-100' style={{backgroundImage:"url('/images/admin.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className='card p-4 shadow-lg' style={{maxWidth: '400px', width: '100%'}}>
            <h4 className='text-center'>
                <FaUser className='me-2 icon-fix'/> Admin Login
            </h4>
            <form onSubmit={handleLogin}>
                <div className='mb-3'>
                    <label htmlFor='username' className='form-label'><FaUser className='me-2 icon-fix'/>Username</label>
                    <input type='text' className='form-control' id='username' placeholder='Enter username' value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className='mb-3'>
                    <label htmlFor='password' className='form-label'><FaLock className='me-2 icon-fix'/>Password</label>
                    <input type='password' className='form-control' id='password' placeholder='Enter password' value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type='submit' className='btn btn-primary w-100 mt-3'><FaSignInAlt className='me-2'/>Login</button>
            </form>
        </div>
        <ToastContainer autoClose={2000} position='top-right' />
    </div>
  )
}

export default AdminLogin