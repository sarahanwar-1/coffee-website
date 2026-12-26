import React , {useState} from 'react'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Signin = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const { signIn, error, loading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    function handleSubmit(e){
        e.preventDefault();

        const success =  signIn(email, password);

        if(success){
            setEmail("");
            setPassword("");
            setShowPassword(false);

            const redirectTo = location.state?.from?.pathname || 
            "/";
            navigate(redirectTo, {replace: true})

        }
    }
  return (
    <div className='min-h-screen bg-linear-to-b from-coffee-cream to-white flex items-center justify-center mb-4  px-4'>
        <div className='w-full max-'>
            <div className='text-center mb-8'>
                <h1 className='font-bold text-coffee-brown text-4xl '>
                    Welcome Back
                </h1>
                <p className='text-gray-600 mb-3'>Sign in to your account</p>
            </div>
            <div className='bg-white border-2 rounded-lg border-coffee-caramel p-8 shadow-lg'>
                <form onSubmit={handleSubmit}
                 className='space-y-5'>

                    <div>
                        <label>
                            Email Address
                        </label>
                        <div className='relative'>
                            <FiMail className='absolute top-4 left-3 text-gray-00' ></FiMail>
                            <input type='email'
                            value={email}
                            onChange={(e)=> setEmail(e.target.value)}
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
                            <input type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e)=> setPassword(e.target.value)}
                            placeholder='Enter Your Password'
                            className=' pl-8 border border-coffee-caramel w-full py-2.5 focus:outline-none focus:ring-2 foucs:ring-coffee-caramel rounded'></input>

                            <button 
                            type='button'
                            onClick={() => setShowPassword(!showPassword)}
                            className='absolute top-4 right-3 text-gray-500'>
                                {showPassword ? <FiEyeOff/> : <FiEye/>}
                            </button>
                        </div>

                    </div>

                    <div className='flex items-center justify-between text-sm'>
                        <label className='flex items-center gap-2 cursor-pointer'>
                            <input type='checkbox' className='accent-coffee-cream'/>
                            Remember me
                        </label>
                        <Link className='text-coffee-orange hover:text-coffee-brown font-medium'> Forgot Password
                        </Link>
                    </div>


                     {error && <p className='text-red-500'>{error}</p>}
                    <button type='submit'disabled={loading} className='w-full bg-coffee-orange py-3 text-white font-bold rounded hover:bg-coffee-brown transition'>{loading ? "Signing in.." : "Sign In" }</button>
                </form>
                <div className='mt-3 pt-3 border-gray-200 border-t text-center'>
                    <p className='text-gray-600'>Dont have an Acoount?</p>
                    <Link to='/signup' className='text-coffee-orange font-bold ml-2 hover:text-coffee-brown'>
                    Sign up
                    </Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Signin