import React, { useState } from 'react'
import axios from "axios";
import { useDispatch } from 'react-redux';
import { addUser } from './utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from './utils/constants';

const Login = () => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLogin, setIsLogin] = useState(true)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  // --- LOGIN ---
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { email, password },
        { withCredentials: true }
      );

      // ✅ update redux before navigation
      dispatch(addUser(res.data.data || res.data));

      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong")
    }
  }

  // --- SIGNUP ---
  const handleSignup = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, email, password },
        { withCredentials: true }
      );

      // ✅ update redux before navigation
      dispatch(addUser(res.data.data || res.data));

      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong")
    }
  }

  return (
    <div className='flex justify-center my-10'>
      <div className="card card-dash bg-base-100 w-96 shadow-2xl">
        <div className="card-body">
          <h2 className="card-title flex justify-center">{isLogin ? "Login" : "Sign Up"}</h2>

          {!isLogin && (
            <>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">First Name</legend>
                <input type="text" className="input" value={firstName} onChange={e => setFirstName(e.target.value)} />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Last Name</legend>
                <input type="text" className="input" value={lastName} onChange={e => setLastName(e.target.value)} />
              </fieldset>
            </>
          )}

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email ID</legend>
            <input type="email" className="input" value={email} onChange={e => setEmail(e.target.value)} />
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} />
          </fieldset>

          <div className="card-actions flex flex-col items-center">
            <p className='text-red-600'>{error}</p>
            {isLogin ? (
              <button className="btn btn-primary mx-auto" onClick={handleLogin}>Login</button>
            ) : (
              <button className="btn btn-success mx-auto" onClick={handleSignup}>Sign Up</button>
            )}
          </div>

          <div className="text-center mt-3">
            {isLogin ? (
              <p>New User? <span className="text-blue-600 cursor-pointer" onClick={() => setIsLogin(false)}>Sign Up</span></p>
            ) : (
              <p>Already signed up? <span className="text-blue-600 cursor-pointer" onClick={() => setIsLogin(true)}>Login</span></p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
