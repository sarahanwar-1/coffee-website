import React, {useState, useRef} from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiMapPin , FiEdit2, FiSave, FiCamera, FiLogOut, FiGlobe, FiX} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';


const Profile = () => {
    const [IsEditing, setIsEditing] = useState(false);
    const [message,  setMessage] = useState("")
    const {user, signOut, updateProfile} = useAuth();
    const navigate = useNavigate();

    const  [formData, setFormData] = useState({

        name: user?.name || "",
        phone:user?.phone || "",
        address:user?.address || "",
        profileImage: user?.profileImage || ""

    })

    const fileUpload = useRef(null);

    if(!user){
        return <Navigate to="/signin" replace  />
    }

    function handleChange(e){
        const {name,value} = e.target;
        setFormData((prev) => ({...prev, [name]: value}));
    }

    function handleImage(e){
        const file = e.target.files[0];
        if(!file) return;

        if(!file.type.startsWith("image/")){
            setMessage("please chhose image file.");
            return
        }
        if(file.size > 2 * 1024 * 1024){
            setMessage("Image is too large. please choose one under 2MB");
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setFormData((prev) => ({...prev, profileImage: reader.result}));
            setMessage("");
        };
        reader.readAsDataURL(file);

    }

    function handleSave(e){

        e.preventDefault();
        if(!formData.name.trim()){
            setMessage("Name is required.")
            return

        }

        const result = updateProfile(formData);
        if (!result.success) {
            setMessage(result.error);
            return;
        }ex 
        setIsEditing(false)
        setMessage("Profile updated successfully!")

    }

    function handleCancel(){
        setFormData(
            {
                 name: user?.name || "",
                 phone:user?.phone || "",
                  address:user?.address || "",
                  profileImage: user?.profileImage || ""
            }
        )
        setMessage("");
        setIsEditing(false)

    }

    function logOut(){
        signOut();
        navigate("/")
    }



  return (
    <div className='min-h-screen bg-gradient-to-b from-coffee-cream to-white py-10 px-4'>

        <div className='max-w-2xl mx-auto '>
            <h1 className='text-4xl font-bold text-coffee-orange mb-8 text-center'>My Profile</h1>
                <div className='bg-white border border-coffee-brown/30 rounded-lg shadow-lg p-8'>
                   <div className='flex flex-col items-center mb-8'>
                    <div className='w-24 h-24 rounded-full bg-coffee-orange text-white flex justify-center items-center text-4xl overflow-hidden font-bold mb-3'>
                    {
                        formData.profileImage
                        ? <img src={formData.profileImage} className='w-full h-full object-cover'/>
                        : (user.name?.[0]?.toUpperCase() || <FiUser /> )
                    }
                         </div>
                         <h1 className='text-2xl font-bold text-coffee-brown'>
                            {user.name}
                         </h1>
                         <p className='text-gray-500'>{user.email}</p>
                   </div>
                   {
                    message && (
                        <p className='text-center text-green-600 font-semibold mb-4'>{message}</p>
                    )
                   }

                   {
                    IsEditing?(
                        <form onSubmit={handleSave} className='space-y-4'>
                            <div>
                                <label className='block text-sm font-semibold text-coffee-brown mb-3'>Profile Photo</label>
                                <div className='flex items-center gap-4'>
                                    <div className='w-16 h-16 rounded-full bg-coffee-orange flex items-center justify-center text-2xl font-bold '>
                                        {
                                            formData.profileImage
                                            ? <img src={formData.profileImage} className='w-full h-full object-cover'/>
                                            :(user.name?.[0]?.toUpperCase() || <FiUser/>)
                                        }


                                    </div>

                                    <button className='flex items-center gap-2 px-4 border border-coffee-orange text-coffee-brown rounded-lg font-semibold hover:bg-coffee-cream cursor-pointer' 
                                    onClick={()=> fileUpload.current.click()}
                                    type='button'>
                                        <FiCamera /> Choose Photo
                                    </button>
                                    <input type='file'
                                    className='hidden' 
                                    accept='image/*'
                                    ref={fileUpload}
                                    onChange={handleImage}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-coffee-brown mb-2 '>Full Name</label>
                                <input type='text'
                                name='name'
                                value={formData.name}
                                onChange={handleChange}
                                className='w-full border border-coffee-brown/40 px-2 py-2 rounded-lg text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-coffee-orange'/>
                            </div>
                             <div>
                                <label className='block text-sm font-semibold text-coffee-brown mb-2 '>Phone Number</label>
                                <input type='tel'
                                name='phone'
                                placeholder='(123 456-7899)'
                                value={formData.phone}
                                onChange={handleChange}
                                className='w-full border border-coffee-brown/40 px-2 py-2 rounded-lg text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-coffee-orange'/>
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-coffee-brown mb-2 '>Address</label>
                                <textarea type='text'
                                name='address'
                                placeholder='123 Main street, city , state '
                                value={formData.address}
                                onChange={handleChange}
                                className='w-full border border-coffee-brown/40 px-2 py-2 rounded-lg text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-coffee-orange'/>
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-coffee-brown mb-2 '>Bio</label>
                                <textarea type='text'
                                name='bio'
                                placeholder='Tell us little about yourself'
                                value={formData.bio}
                                onChange={handleChange}
                                className='w-full border border-coffee-brown/40 px-2 py-2 rounded-lg text-coffee-espresso focus:outline-none focus:ring-2 focus:ring-coffee-orange'/>
                            </div>

                            <div className=' flex gap-4 '>
                                <button  type='submit'
                                className='flex flex-1 items-center justify-center gap-2 bg-coffee-orange text-white font-bold py-3 rounded-lg px-1 cursor-pointer hover:bg-coffee-brown'>
                                    <FiSave /> Save Change
                                </button>

                                  <button  type='button' onClick={handleCancel}
                                className='flex flex-1 items-center justify-center gap-2 text-coffee-brown font-bold py-3 rounded-lg px-1 cursor-pointer hover:bg-coffee-cream'>
                                    <FiX /> Cancel
                                </button>
                            </div>

                        </form>

                    ): (
                        <div className='space-x-8'>
                            <div className='flex items-center gap-2 mb-1'>
                                <FiMail />
                                <span>{user.email}</span>
                            </div>

                             <div className='flex items-center gap-2 mb-1'>
                                <FiPhone />
                                <span>{user.phone || "No phone number added"}</span>
                            </div>
                             <div className='flex items-center gap-2 mb-1'>
                                <FiGlobe />
                                <span>{user.address || "No address added"}</span>
                            </div>
                             <div className=' gap-2'>
                                <p className='text-sm font-bold text-coffee-brown mb-1'>Bio</p>
                                <p>{user.bio || "No bio added yet."}</p>
                            </div>
                            <button className='w-full flex items-center justify-center gap-2 border border-coffee-orange my-4 bg-coffee-orange text-white font-bold py-2 rounded-lg hover:bg-coffee-brown cursor-pointer'
                            onClick={()=>setIsEditing(true)}>
                                <FiEdit2 /> Edit Profile
                            </button>

                            <button className='w-full flex items-center justify-center gap-2 border border-red-500 my-2  text-red-500 font-bold py-2 rounded-lg hover:bg-red-200 cursor-pointer'
                            onClick={()=>logOut()}>
                               Log Out
                            </button>

                        </div>
                    )
                   }
                    </div>
        </div>

    </div>
  )
}

export default Profile