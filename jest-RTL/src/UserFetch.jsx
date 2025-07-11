import axios from "axios";
import React from "react";
import { useEffect, useState } from "react";

export default function UserFetch() {
    const [user, setUser] = useState('');
    const [loading, setLoading] = useState(true);
    
    useEffect( ()=> {
        const loadUser = async() => {
            try{
                const response = await axios.get('https://jsonplaceholder.typicode.com/users/3');
                setUser(response.data);
            }
            catch(error){
                console.error('Api failed:', error);
            }
            finally{
                setLoading(false)
            }
        }

        loadUser();
    },[])

    return(
        <>
        {loading ? <p>Loading...</p> : <p>Name: {user.name}</p>}
        </>
    )
}