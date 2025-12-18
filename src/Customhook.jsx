import React, { useEffect, useState } from 'react'

 const Customhook = () => {
    const[post,setPost] = useState([])
    const[user,setUser] = useState([])
    useEffect(()=>{
        fetch("'https://jsonplaceholder.typicode.com/posts'")
         .then((res)=>res.json())
         .then((data)=>setPost(data))

        fetch("https://jsonplaceholder.typicode.com/users")
         .then((res)=>res.json())
         .then((data)=>setUser(data))
    }[])

  return (
    <div>
        <h3>post Dtail</h3>
        <table>
            <thead>
                <tr>
                <td>Id</td>
                <td>Title</td>
                <td>Body</td>
            </tr>

            </thead>
            <tbody>
                {
                    post.map((i)=>{
                        return(
                            <tr>
                                <td>{i.id}</td>
                                <td>{i.title}</td>
                                <td>{i.body}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
        <hr />
        <h3>User Detail</h3>
        
        
    </div>
    

  )
}
export default Customhook