import React, { useEffect } from 'react'
import NavBar from './NavBar'
import { Outlet, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import { useDispatch, useSelector } from 'react-redux'
import { BASE_URL } from './utils/constants'
import { addUser } from './utils/userSlice'
import axios from 'axios'
const Body = () => {
  const Navigate=useNavigate()
  const dispatch=useDispatch()
  const user=useSelector(store=>store.user)
  const fetchuser=async()=>{
    try {
      if(user)return 
      const res=await axios.get(BASE_URL+"/profile/view",{
        withCredentials:true,
      })
      dispatch(addUser(res.data))
    } catch (error) {
      Navigate('/login')
      console.log(error);
      
    }
  }
  useEffect(()=>{
    
fetchuser()
    
  },[])
  return (
    <div>
      <NavBar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default Body
