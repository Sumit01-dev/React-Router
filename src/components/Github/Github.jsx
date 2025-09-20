import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
  const data = useLoaderData()

  if (!data) {
    return (
      <div className="text-center m-4 bg-red-600 text-white p-4 text-2xl">
        Failed to load GitHub data.
      </div>
    )
  }

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      Github followers: {data.followers}
      <div>
        <img src={data.avatar_url} alt="Git picture" width={300} />
      </div>
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
  try {
    const response = await fetch('https://api.github.com/users/hiteshchoudhary')
    if (!response.ok) {
      throw new Error("Failed to fetch GitHub user")
    }
    return response.json()
  } catch (error) {
    console.error(error)
    return null // so useLoaderData() gives `null` instead of `undefined`
  }
}
