import React, {useState} from 'react'
import { FiMail, FiLock ,FiUser,FiEye, FiEyeOff} from 'react-icons/fi'
import {Link, useNavigate} from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail]  = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword , setShowPassword] = useState(false);
      const [showConfirmPassword , setShowConfirmPassword] = useState(false);

    const {signUp, loading, error} = useAuth();
    const navigate = useNavigate();

    function handleSubmit (e) {
        e.preventDefault();

        if(password !== confirmPassword){
            alert("Password do not match")
            return
        }

        const result = signUp(email, password, name);

        if(result.success){
            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("")
            setShowPassword(false)
            setConfirmPassword(false)

            navigate("/");

          
        }

    }



  return (
    <div className='min-h-screen bg-linear-to-b from-coffee-cream to-white flex items-center justify-center mb-4  px-4'>
        <div className='w-full max-'>
            <div className='text-center mb-8'>
                <h1 className='font-bold text-coffee-brown text-4xl '>
                    Welcome Back
                </h1>
                <p className='text-gray-600 mb-3'>Create your Account</p>
            </div>
            <div className='bg-white border-2 rounded-lg border-coffee-caramel p-8 shadow-lg'>
                <form onSubmit={handleSubmit} className='space-y-5'>
                     <div>
                        <label>
                            Full Name
                        </label>
                        <div className='relative'>
                            <FiUser className='absolute top-4 left-3 text-gray-00' ></FiUser>
                            <input type='name'
                            value={name}
                            onChange={(e)=> setName(e.target.value)}
                            placeholder='enter your full name'
                            className=' pl-8 border border-coffee-caramel w-full py-2.5 focus:outline-none focus:ring-2 foucs:ring-coffee-caramel rounded'></input>
                        </div>

                    </div>

                    <div>
                        <label>
                            Email Address
                        </label>
                        <div className='relative'>
                            <FiMail className='absolute top-4 left-3 text-gray-00' ></FiMail>
                            <input type='email'
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            placeholder='you@example.com'
                            className=' pl-8 border border-coffee-caramel w-full py-2.5 focus:outline-none focus:ring-2 foucs:ring-coffee-caramel rounded'></input>
                        </div>

                    </div>
                     <div>
                        <label>
                          Password
                        </label>
                        <div className='relative'>
                            <FiLock className='absolute top-4 left-3 text-gray-500' ></FiLock>
                            <input type={showPassword  ? "text" : "password"}
                            value={password}
                            onChange={(e)=> setPassword(e.target.value)}
                            placeholder='Enter Your Password'
                            className=' pl-8 border border-coffee-caramel w-full py-2.5 focus:outline-none focus:ring-2 foucs:ring-coffee-caramel rounded'></input>

                            <button type='button'
                            onClick={()=> setShowPassword(!showPassword)

                            }
                             className='absolute right-3 top-4 text-gray-500'>
                                {showPassword ? <FiEyeOff/> : <FiEye /> }

                            </button>
                        </div>

                    </div>

                     <div>
                        <label>
                          Confirm  Password
                        </label>
                        <div className='relative'>
                            <FiLock className='absolute top-4 left-3 text-gray-500' ></FiLock>
                            <input type={showConfirmPassword  ? "text" : "password"}

                            placeholder='Enter Your Password'
                            value={confirmPassword}
                            onChange={(e)=> setConfirmPassword(e.target.value)}
                            className=' pl-8 border border-coffee-caramel w-full py-2.5 focus:outline-none focus:ring-2 foucs:ring-coffee-caramel rounded'></input>

                             <button type='button'
                            onClick={()=> setShowConfirmPassword(!showConfirmPassword)

                            }
                             className='absolute right-3 top-4 text-gray-500'>
                                {showConfirmPassword ? <FiEyeOff/> : <FiEye /> }

                            </button>
                        </div>

                    </div>
                   

                   {error && <p className='text-red-500 text-sm '>{error}</p>}
                    <button type='submit'
                    disabled={loading}
                     className='w-full bg-coffee-orange py-3 text-white font-bold rounded hover:bg-coffee-brown transition'>{loading ? "Creating Account...." : "Sign up"}</button>
                </form>
                <div className='mt-3 pt-3 border-gray-200 border-t text-center'>
                    <p className='text-gray-600'>Already have an Acoount?</p>
                    <Link to='/signin' className='text-coffee-orange font-bold ml-2 hover:text-coffee-brown'>
                    Sign in
                    </Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Signup