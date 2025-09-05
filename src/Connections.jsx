import axios from 'axios'
import React, { useEffect } from 'react'
import { BASE_URL } from './utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { addConnections } from './utils/connectionSlice'

const Connections = () => {
    const connections = useSelector(store => store.connections)
    const dispatch = useDispatch()

    const fetchConnections = async () => {
        try {
            const res = await axios.get(BASE_URL + '/user/connections', { withCredentials: true })
            console.log(res.data.data);
            dispatch(addConnections(res.data.data))
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchConnections()
    }, [])

    if (!connections) return null;
    if (connections.length === 0) return <h1 className='text-center text-2xl my-10'>No connections found!</h1>

    return (
        <div className="px-4 sm:px-6 lg:px-20 py-10">
            <h1 className='font-bold text-3xl text-center mb-10'>Connections</h1>
            <div className='flex flex-col gap-6'>
                {connections.map((connection) => (
                    <div key={connection._id} className='flex flex-col sm:flex-row items-center sm:items-start bg-gray-200 rounded-lg p-4 sm:p-6 gap-4 sm:gap-6'>
                        <img
                            className='h-28 w-28 sm:h-32 sm:w-32 rounded-xl object-cover'
                            src={connection.photoUrl}
                            alt={`${connection.firstName} ${connection.lastName}`}
                        />
                        <div className='flex flex-col text-center sm:text-left'>
                            <h1 className='font-bold text-lg sm:text-xl'>{connection.firstName} {connection.lastName}</h1>
                            <p className='text-sm sm:text-base'>{connection.about}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Connections
