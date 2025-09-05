import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BASE_URL } from './utils/constants'
import axios from 'axios'
import { addRequest, removeRequest } from './utils/requestSlice'

function Requests() {
  const dispatch = useDispatch()
  const requests = useSelector(store => store.requests)

  // Accept or reject a request
  const reviewRequests = async (status, requestId) => {
    try {
      await axios.post(
        `${BASE_URL}/request/review/${status}/${requestId}`,
        {},
        { withCredentials: true }
      )
      // Remove reviewed request from state
      dispatch(removeRequest(requestId))
    } catch (error) {
      console.log(error)
    }
  }

  // Fetch received connection requests
  const fetchRequests = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/request/received`, {
        withCredentials: true
      })
      dispatch(addRequest(res.data.data))
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  if (!requests) return null
  if (requests.length === 0)
    return <h1 className="text-center text-2xl mt-10">No requests</h1>

  return (
    <div className="px-4 sm:px-6 lg:px-20 py-10">
      <h1 className="font-bold text-3xl text-center mb-10">Requests</h1>
      <div className="flex flex-col items-center gap-6 ">
        {requests.map(request => (
          <div
            key={request._id}
            className="flex flex-col sm:flex-row items-center sm:items-start bg-gray-200 rounded-lg p-4 sm:p-6 gap-4 sm:gap-6 w-full sm:max-w-xl"
          >
            <img
              className="h-28 w-28 sm:h-32 sm:w-32 rounded-xl object-cover"
              src={request.fromUserId?.photoUrl || '/default.jpg'}
              alt={`${request.fromUserId?.firstName}'s avatar`}
            />
            <div className="flex flex-col text-center sm:text-left flex-1">
              <h1 className="font-bold text-lg sm:text-xl">
                {request.fromUserId?.firstName} {request.fromUserId?.lastName}
              </h1>
              <p className="text-sm sm:text-base">{request.fromUserId?.about}</p>
              <div className="flex gap-2 mt-4 justify-center sm:justify-start">
                <button
                  className="btn btn-success"
                  onClick={() => reviewRequests('accepted', request._id)}
                >
                  Accept
                </button>
                <button
                  className="btn btn-error"
                  onClick={() => reviewRequests('rejected', request._id)}
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Requests
