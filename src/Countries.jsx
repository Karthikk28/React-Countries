import React, { useEffect, useState } from 'react'
import axios  from 'axios'
import { Link,Outlet } from 'react-router-dom'

function Countries() {
    var [countries,setCountries]=useState([])
    useEffect(() => {
        axios.get("https://restcountries.com/v3.1/all?fields=name,flags,population").then((res)=>{
            setCountries([...res.data])
        })
    }, [])

    return (
    <div className='mybox'>
        <h1>Countries</h1>
        <ul id='countries'>
            {
            countries.length> 0 && countries.map((country)=>{
                return<li>
                    <h3>{country.name.common}</h3>
                    <img src={country.flags.png}/>
                
                
                </li>
        })
        }
        </ul>
        
    </div>

);
}

export default Countries