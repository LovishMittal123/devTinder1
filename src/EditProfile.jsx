import React, { useState, useEffect } from 'react'
import UserCard from './UserCard'
import { BASE_URL } from './utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from './utils/userSlice'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const EditProfile = () => {
  const dispatch = useDispatch()
const navigate=useNavigate()
  const user = useSelector(store => store.user)

  // Local state for editing
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [gender, setGender] = useState("")
  const [age, setAge] = useState("")
  const [about, setAbout] = useState("")
  const [photoUrl, setPhotoUrl] = useState("")
  const [error, setError] = useState("")
  const [showToast, setShowToast] = useState(false)

  // 🔹 Sync local state whenever Redux `user` changes
  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "")
      setLastName(user.lastName || "")
      setGender(user.gender || "")
      setAge(user.age || "")
      setAbout(user.about || "")
      setPhotoUrl(user.photoUrl || "")
    }
  }, [user])

  const saveProfile = async () => {
    try {
      setError("")
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, gender, age, about, photoUrl },
        { withCredentials: true }
      )

      // 🔹 Update Redux user immediately
      dispatch(addUser(res.data.data))

      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
      navigate('/')
    } catch (error) {
      const message =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Something went wrong"
      setError(message)
    }
  }

  return (
    <>
      <div className="flex justify-center">
        <div className="flex justify-center my-10 mx-10">
          <div className="card card-dash bg-base-100 w-96 shadow-2xl">
            <div className="card-body">
              <h2 className="card-title flex justify-center">Edit Profile</h2>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">First Name</legend>
                <input
                  type="text"
                  className="input"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Last Name</legend>
                <input
                  type="text"
                  className="input"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Gender</legend>
                <input
                  type="text"
                  className="input"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Age</legend>
                <input
                  type="text"
                  className="input"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">About</legend>
                <input
                  type="text"
                  className="input"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Photo Url</legend>
                <input
                  type="text"
                  className="input"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </fieldset>

              {error && <p className="text-red-600 mt-2">{error}</p>}

              <div className="card-actions flex justify-center mt-4">
                <button className="btn btn-primary" onClick={saveProfile}>
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        <UserCard
          user={{ firstName, lastName, age, about, gender, photoUrl }}
        />
      </div>

      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
    </>
  )
}

export default EditProfile
