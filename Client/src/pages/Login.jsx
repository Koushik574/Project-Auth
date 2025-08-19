import React from 'react'
import { useState } from 'react'
import {useNavigate} from "react-router-dom"

// ❌ No useEffect here – login page shows static fields; no side-effects needed on load.

const Login = () => {

   const [formData, setFormData] =  useState({
        username:"",
        password:"",
    })

    const [show, setShow] = useState(false)

    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData(
            (prev) => 
                // Handles input changes by updating the corresponding field in formData while keeping the rest unchanged
                ({...prev, [e.target.name]: e.target.value})
        )
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try{
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(formData)
            })
            const data = await res.json() //response from backend that login is success or failure

            if(res.ok){
                alert("login success")
                navigate("/dashboard")
                setFormData({username: "", password: ""})
            }else{
                alert(data.message || "login failed")
                setFormData({username: "", password: ""})

            }

        }catch(err){
            console.log("Error during login", err)
            alert("something went wrong")
            setFormData({username: "", password: ""})
        }
    }

  return (
    <section className="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-lg shadow dark:border dark:bg-gray-800 dark:border-gray-700 p-6">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white text-center">
          Login to your account
        </h1>
        <form className="space-y-4 md:space-y-6 mt-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="username"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Your username
            </label>
            <input
              type="text"
              placeholder='Username'
              name="username" //name is used in code to know which field was updated.
              id="username" //Linking <label for="password"> USEFUL FOR LABEL
              value={formData.username} //It means the input field gets its value from the formData.password state.
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              required
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Password
            </label>
            <input
              type={(show) ? ("text") : ("password")}
              placeholder='●●●●●●●●'
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              required
            />
              {/* Yes, exactly! For buttons that perform actions other than submitting the form, you should explicitly set type="button". */}
             <button type="button" onClick={() => setShow(!show)} className='bg-yellow-300'>{(show) ? ("📕") : ("📖")}</button>
          </div>

          <button
            type="submit"
            className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-800"
          >
            Login
          </button>
          <div>
            <button onClick={() => (navigate("/signup"))} className='bg-purple-500'>Sign Up</button>
            <button onClick={() => (navigate("/reset-password"))} className='bg-orange-500'>Reset Password</button>
          </div>
        </form>
      </div>
    </section>  
  )
}

export default Login