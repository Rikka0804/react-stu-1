import { useState,useEffect } from "react"

export default function index() {
  interface user{
    id: number,
    name: string,
    email: string
  }
  const [user,setUser] = useState<user>()
  const [loading,setLoading] = useState(false)
  const [userId,setUserId] = useState('1')
  useEffect(()=>{
    setLoading(true)
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(res=>res.json())
    .then(data=>{
      setUser(data)
      setLoading(false)
    })
  },[userId])
  return (
    <div>
      <input type="text"  value={userId} onChange={(e) => setUserId(e.target.value)}/>

      {loading ? <p>Loading...</p> : (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  )
}
