import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: "user",
    })

    const [show, setShow] = useState(false)

    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value})
    }

     const handleSubmit = async (e) => {
        e.preventDefault()
        try{
            const res = await fetch("http://localhost:5000/api/auth/signup", {
                method:"POST",
                headers:{ 
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData), //payload
            })

            const data = await res.json()

            if(res.ok){
                setFormData({username: "", email: "", password: "", role: ""})
                alert("Signup successful, please log in")
                navigate("/")
            }else{
                setFormData({username: "", email: "", password: "", role: ""})
                alert(data.message || "Signup failed")
            }

        }catch(err){
            console.error("SignUp error: ", err)
            alert("Server error")
            setFormData({username: "", email: "", password: "", role: ""})
        }
     }


  return (
     <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Sign Up</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />

        <input
          type={(show) ? ("text") : ("password")}
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        {/* Yes, exactly! For buttons that perform actions other than submitting the form, you should explicitly set type="button". */}
        {/* State Update Based on Previous State:, "Boolean Toggling" or "State Toggling", Conditional Rendering, Derived State */}
        <button type="button" onClick={() => setShow(!show)} className='bg-yellow-300'>{(show) ? ("📕") : ("📖")}</button>

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  )
}

export default Signup