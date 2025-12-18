import React, { useState } from 'react'

 const SortCurd = () => {
    const [data,setData]=useState({
        name:'',
        age:'',
        salary:''
    })
    const [alldata,setAlldata]=useState([])
    const [id,setId]=useState('')

    const handalChange=(e)=>{
        const {name,value}= e.target;
        setData({
            ...data,[name]:value,
            
        })
    }
    const saveData=(e)=>{
        e.preventDefault()
        if(id !=''){
            //update
            let res=alldata.map((i,index)=>{
                if(index===id){
                   i=data
                }
                return i
            })
            setAlldata(res)
        }else{
            //insert
        setAlldata([...alldata, data]) 
        }   
        setData({ name: '', age: '', salary: '' })
        setId('')
    }
    //delect
    const delData=(id)=>{
        let remainData=alldata.filter((i,index)=>{
            return index!=id
        })
        setAlldata(remainData)
    }
    //edit
    const editData=(id)=>{
        let editData=alldata.find((i,index)=>{
            return index===id
        })
        setData(editData)
        setId(id)
    }
  return (
    <div>
        <form action="#" method='post' onSubmit={saveData}>
            Name:
            <input type="text" name='name' id='name'onChange={handalChange} value={data.name}/> <br /> <br />
            Age:
            <input type="number" name='age' id='age' onChange={handalChange} value={data.age}/> <br /> <br />
            salary:
            <input type="number" name='salary' id='salary' onChange={handalChange} value={data.salary}/> <br /> <br />
            <input type="submit" value="save" />
        </form>
        <table border={1} style={{width:"100%", marginTop:"20px"}}>
            <tr >
                <td>Id</td>
                <td>name</td>
                 <td>age</td>
                 <td>salary</td>
                 <td>Action</td>
            </tr>
            {alldata.map((i,index)=>{
                return(
                    <tr key={index}>
                        <td>{index+1}</td>
                        <td>{i.name}</td>
                        <td>{i.age}</td>
                        <td>{i.salary}</td>
                        <td>
                            <button onClick={()=>editData(index)}>Edit</button>
                            <button onClick={()=>delData(index)}>Delect</button>
                        </td>
                    </tr>

                )
            })
            }
        </table>
    </div>
  )
}
export default SortCurd
