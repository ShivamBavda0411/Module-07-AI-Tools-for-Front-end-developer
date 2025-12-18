import React, { useState } from 'react'

 const Example = () => {
    const [name,setName ] = useState('')
    const [joindate,setJoindate ] = useState('')
    const [salary,setSalary ] = useState('')
    const [mobile_no,setMobile_no ] = useState('')
    const [alldata,setAllData ] = useState([])
    const changeName = (e)=>{
        setName(e.target.value)

    }
    //insert section 
    const saveData = (e)=>{
        e.preventDefault();
        if(id != ""){
            //update
            let res = data.map((i,index)=>{
                if(index==id){
                    i.name=name
                    i.joindate=joindate
                    i.salary=salary
                    i.mobile_no=mobile_no
                }
                return i
            })
            setAllData(res)
        }else {
            // insert 
            setAllData([
                ...data,
                {
                    name:name,
                    joindate:joindate,
                    salary:salary,
                    mobile_no:mobile_no,
                },
            ]);
        }
        setName('')
        setJoindate('')
        setSalary('')
        setMobile_no('')

    };
    const delData = (id) => {
        //1 2 3 4 5
        let res = data.filter((i,index)=> index != id);
        setAllData(res);
    };
  return (
    <div>
        <form  action="#" method='post' onSubmit={saveData}>
            <label htmlFor="">Name:</label>
            <input type="text" name="name" id='name' onChange={changeName} /><br /><br />
            <label htmlFor="">Joindate:</label>
            <input type="number" name="joindate" id='joindate' onChange={(e)=>setJoindate(e.target.value)}/><br /><br />
            <label htmlFor="">Salary:</label>
            <input type="number" name="salary" id='salary' onChange={(e)=>setSalary(e.target.value)} /><br /><br />
            <label htmlFor="">Mobile no:</label>
            <input type="number" name="mobile no" id='mobile no' onChange={(e)=>setMobile_no(e.target.value)} /><br /><br />
            <input type="submit" value="Save" />

        </form>
        <br /> <br />
        <table border={'2'}>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Joindate</th>
                <th>Salary</th>
                <th>mobile_no</th>
                <th>Action</th>

            </tr>
            {
                alldata.map((i,index)=>{
                    return (
                        <tr>
                            <td>{index+1}</td>
                            <td>{i.name}</td>
                            <td>{i.joindate}</td>
                            <td>{i.salary}</td>
                            <td>{i.mobile_no}</td>
                            <td>
                            <button onClick={() => editData(index)}>Edit</button>
                            <button onClick={() => delData(index)}>delete</button>
                            </td>
                         </tr>
                    );
                })
            }
        </table>
    </div>
  )
}
export default Example