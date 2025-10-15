import axios from "axios"
import { useEffect, useState } from "react"
import {Link} from "react-router-dom";
interface Student {
    name : string , 
    email : string  , 
    id : number , 
    phone : string , 
    website : string 
 }


export default function Bai2 ( ) { 
    const [students , setStudents ] = useState<Student[]>([]) 


    useEffect ( () => { 
        axios.get('https://jsonplaceholder.typicode.com/users').then( (res) => {setStudents(res.data)})

    } , [])  
    console.log(students)
    return (<> 
        <ul>
        {students.map((val) => (
          <li key={val.id}>
            <Link to={`/bai2/${val.id}`}>{val.name}</Link> - {val.email}
          </li>
        ))}
      </ul>
        
    </>)
}