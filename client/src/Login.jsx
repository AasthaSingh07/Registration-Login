import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    axios.defaults.withCredentials = true;
    const handleLogin = (e) => {
        e.preventDefault();
        axios.post('http://localhost:3001/login', { email, password })
        .then(response => {
            if(response.data.message === "Success") {
                navigate('/home');
            } else {
                alert(response.data.message);
            }
        })
    }
    
  return (
    <div>
       <div className='d-flex justify-content-center align-items-center bg-secondary vh-100'>
        <div className='bg-white p-3 rounded w-25'>
            <h2>Login</h2>
            <form>
                <div className="mb-3">
                    <label htmlFor='name'>
                        <strong>Email</strong>
                    </label>
                    <input type="email" placeholder='Enter Email' autoComplete='off' id='email' name='email' className='form-control rounded-0' onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor='password'>
                        <strong>Password</strong>
                    </label>
                    <input type="password" placeholder='Enter Password' autoComplete='off' id='password' name='password' className='form-control rounded-0' onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type='submit' onClick={handleLogin} className='btn btn-success w-100 rounded-0'>Login</button>
                <p>Don't Have an Account</p>
                <Link to="/register" className='btn btn-default border w-100 bg-light rounded-0 text-decoration-none'>Register</Link>
            </form>
        </div>
    </div>
    </div>
  )
}
