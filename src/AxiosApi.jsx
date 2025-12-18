import React, { useEffect, useState ,} from 'react';
import axios from 'axios';

 const AxiosApi = () => {
    const [prodData,setProducts]=useState([])
    useEffect(()=>{
        axios.get('https://fakestoreapi.com/products')
        .then((res)=>setProducts(res.data))
        
    },[])
  return (
    <div>
        <table border={1} style={{width:"100%", marginTop:"20px"}}> 
            <tr>
                <th>Id</th>
                <th>Img</th>
                <th>Title</th>
                <th>Category</th>
                <th>description</th>
                <th>price</th>
            </tr>
            {
                prodData.map((i)=>{
                    return(
                        <tr>
                            <td>{i.id}</td>
                            <td><img src={i.image} alt="" width={50} height={50} /></td>
                            <td>{i.title}</td>
                            <td>{i.category}</td>
                            <td>{i.description}</td>
                            <td>{i.price}</td>
                        </tr>
                    )
                })
            }
        </table>
    </div>
  )
}

export default AxiosApi