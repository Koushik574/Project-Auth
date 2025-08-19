import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import {useNavigate} from "react-router-dom"
import Admin from './Admin'

// ✅ useEffect is needed – fetch user info as soon as page loads using the stored cookie.


const Dashboard = () => {

    const [userInfo, setUserInfo] = useState(null)
    const [error, setError] = useState("")
    const navigate = useNavigate()
    const [admin, setAdmin] = useState(false)

    useEffect(() => {
        fetchDashboard()
    },[])

    const fetchDashboard = async () => {
                try{
                    const res = await fetch("http://localhost:5000/api/auth/dashboard",{
                            method:"GET",
                            credentials:"include",
                        })

                        if(!res.ok){
                            throw new Error("Unauthorized or token expired")
                        }

                        const data = await res.json()
                        setUserInfo(data)
                }catch(err){
                    setError(err.message)

                }

    }

    const handleLogOut = () => {
        fetch("http://localhost:5000/api/auth/logout", {
            method: "POST",
            credentials: "include",
        })
        .then((res) => {
            if(res.ok){
                navigate("/")
            }
        }).catch((err) => {
            console.log("Logout failed", err)
        })
    }

    console.log(userInfo)

    const goToAdmin = () =>{
        if(userInfo.role === "admin"){
            // navigate("/admin")
            setAdmin(true)
        }else{
            alert("you are not an admin")
        }
    }


  return (
    <div>Dashboard 
        {userInfo ? (`WELCOME from frontend<- ${userInfo.message} role ${userInfo.role}`) : (error)}
        <button onClick={handleLogOut} className='bg-red-500 rounded'>Log Out</button>
        <button onClick={goToAdmin} className='bg-green-500 rounded'>Admin Page</button> 
        {admin && <Admin adminName={userInfo.message}/>}   
    </div>
  )
}

export default Dashboard