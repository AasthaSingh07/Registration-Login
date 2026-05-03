import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    axios.defaults.withCredentials = true;
    useEffect(() => {
        axios.get('http://localhost:3001/home')
        .then(response => {
            console.log(response)
            if(response.data !== "Success"){
                navigate('/login');
            }
        })
        .catch(err => console.log(err))
    },[])
  return (
    <div>
        <h1>Home Component</h1>
    </div>
  )
}

export default Home
