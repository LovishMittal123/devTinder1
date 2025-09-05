import React from 'react'
import { BASE_URL } from './utils/constants'
import { useDispatch } from 'react-redux'
import axios from 'axios'
import { removeFeed } from './utils/feedSlice'

const UserCard = ({ user = {} }) => {
  const { firstName, lastName, age, gender, photoUrl, about, _id } = user
  const dispatch = useDispatch()

  const handleSendRequest = async (status, userId) => {
    try {
      await axios.post(
        `${BASE_URL}/request/send/${status}/${userId}`,
        {},
        { withCredentials: true }
      )
      // remove user from feed
      dispatch(removeFeed(userId))
    } catch (error) {
      console.error("Error sending request:", error.response?.data || error.message)
    }
  }

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm mx-auto my-10 bg-pink-100">
        <figure>
          <img
            className="py-5 border h-[250px] object-cover"
            src={photoUrl || "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAM0AAACUCAMAAAAH411kAAAAMFBMVEWzs7P////t7e2wsLCsrKz8/Pzl5eXMzMz4+PjAwMC2trbz8/O6urrHx8fPz8/a2trLimq6AAAD90lEQVR4nO2cjZaCIBBGkwENEXj/t12obdfKSmCUzw73Acp7Bobh93TaErqw6V/sSC+E6P2gp9ofwkL3i+qdnU5HD1I3Q3g7HbrVkZnrxAjpA/uQ7+5Rwh/Yx3ZPGK/lQX30s03w6adD6shpySb4uMPlN5KjFcs2IcFpWfv7UiBp+1cqF/yBssHk1VuXwFkfQ4cmf/7kEjlC76HTYD6b/PYedJ0QmJUusbVZ7PDQ6zy2qONGXB06uVU95h/lYaND9DmVPeuMtT97mRyZS3QwSej/czxiW6MhIzIXLF6ZQzoxAczA6zpjUmq+x8AFx+XLhCIHrOuMuZ3mgsKawD0tASTiodoaFYUm9JzaAnNoKJPpFFLPkQUJ7UoPZHP6/LkfEEBr1QsLZ4mccZqaLMxoXSw+cWzer8+soq8t8QetXQl4ZwNTrFF+wfkHzpIHh42x32Rzbjab0Gwe+a5+82U2X5Whha5tcaPZNJt9aDbANgwzApypNMv85rtscGZrX2XDsi7QbDZBFy91RhuIqpPGnM3bJ4yDSGo8Mh3G+EmOSQZiAJ0YMsANW1uGLEONdsNVtynavX2g+rEOVpvqW1KsNvVbWumO55z6WUAzVJy/qPoDDmOGBijVSs89zKjebTibGsZqJ1dwqo82EbI8wUFZVucpoiFCE+EIDswuLtny4AAdGyo/NNQJGJkQnVIZnF3PgCw9NoR1drCwrUEdHYwUJQKkdhYpKteqz9KeKDjdrTAWBucUDDo4Q82M3LaGNNT8kT01QClp7slc9cQ5AnnPmDOpNlhXCP7JamsA0+cXyPSZDvL1/ORBB6rafCR1jR32QuGVxAJHALezCKXkNfhb+TSub2vKQc1qlqDFp0UWwbkI8ZrVeyBwU7RF1trAN7MIrRxzan/nOsZ1MvgZILL6nhT4UHNFri3VxAFetEnYB8VaQ1skZWENcj1gDqUseqoBW4fSNj8M4KsP/1DqXNoARydZBnm2lrcB6jATddaKTQdx5uEBWvNi2iuUQ3rIM3yKLtuWFlaDPAcVVIZ1r7+9wzhdP0BEQYXhMHT0ub6FW8uIiCbnBduJ2yjkY4jk7kok5eR6wXhC9YoylyeY9zQK/6W9MOwqN6NzUHJ2pB3KnviqaG/OjA3spZLXp03fxL20L7W1yUxJDHIbodDrdXkqTkdYbp/wc6F97RaTRzznBYNQtzAMkCUob3mquaBi66pc6RleKo0lGOcAWYDxpTsK0jLVLSyYorkQjZ7vIDoHqi8ID+dFISbyr0/lP8C5HfmnWBBt+uzardlsTbNpNvvQbJrNPjSbZrMPzabZ7EOzaTb70GyuSL63XdgoiI0VcBScmxrxyHY5ID/zR0Yztw7+dAAAAABJRU5ErkJggg=="}
            alt={`${firstName || "User"} profile`}
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {firstName} {lastName}
          </h2>
          <p className="text-sm text-gray-700">{about || "No bio available"}</p>
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => handleSendRequest("ignored", _id)}
            >
              Ignore
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => handleSendRequest("interested", _id)}
            >
              Interested
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserCard
