import axios from "axios";
import { useEffect, useState } from "react";
import { useParams,Link } from "react-router-dom"


interface Student {
    name : string , 
    email : string  , 
    id : number , 
    phone : string , 
    website : string 
 }


export default function bai2details () { 

    const { id } = useParams<{ id: string }>();
    const [student, setStudent] = useState<Student | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect ( ()=> {  
        if (!id) {
            setError('Không tồn tại Id ');
            setLoading(false);
            return;
        }

        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                
                const foundStudent = res.data.find((user: Student) => user.id === parseInt(id));
                if (foundStudent) {
                    setStudent(foundStudent);
                } else {
                    setError('404 not found');
                }
            })
            .catch(() => {
                setError('Failed to fetch data');
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!student) {
        return <div>404 not found</div>;
    }

    return ( 
        <div>
            <h2>Details</h2>
            <div>
                <p><strong>ID:</strong> {student.id}</p>
                <p><strong>Name:</strong> {student.name}</p>
                <p><strong>Email:</strong> {student.email}</p>
                <p><strong>Phone:</strong> {student.phone}</p>
                <p><strong>Website:</strong> {student.website}</p>
                <Link to="/bai2">Back to List</Link>
            </div>
        </div>
    )
}