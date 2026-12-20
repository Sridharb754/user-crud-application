import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { data } from 'react-router-dom';
function App() {
//read fetch data from api

const[user,setuser]=useState([])

useEffect(()=>{
  axios.get('https://fakestoreapi.com/users')
  .then((response)=>{
    const data=response.data.map((user)=>({
      id:user.id,
      username:user.username,
      email:user.email,
      phone:user.phone
    }))
       setuser(data)
  })
   .catch((error)=>{
    console.log(error)
   })
},[])





  return (
    <div className="container">
      <h1>User Crud Application</h1>
      <form>
       <input type="text"
        placeholder="enter your name "
        value=""
        onChange={()=>{}}
        required
        />
        <input type="email"
        placeholder="enter your email"
         value=""
        onChange={()=>{}}
        required
        />
        <input type="number"
        placeholder="enter your phone"
         value=""
        onChange={()=>{}}
        required
        />
        <button type="submit">Add user</button>
        </form>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>phone</th>
              <th>Action</th>
           </tr>
          </thead>
          <tbody>
            {user.map((user)=>(
            <tr key={user.id}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>
                <button>Edit</button>
                <button >delete</button>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
    </div>
  );
}

export default App;
