import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  // Read fetch data from API

  const [user, setuser] = useState([]);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");

  const [editid, seteditid] = useState(null);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/users')
      .then((response) => {
        const data = response.data.map((user) => ({
          id: user.id,
          firstname: user.username,
          email: user.email,
          phone: user.phone
        }));

        setuser(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // CREATE AND UPDATE
  const handlesubmit = async (event) => {
    event.preventDefault();

    const newUser = {
      username: name,
      email: email,
      phone: phone
    };

    if (editid !== null) {
      // UPDATE
      await axios.put(`https://fakestoreapi.com/users/${editid}`,newUser)

    } else {
      // CREATE
      // GET, PUT, POST, DELETE

      const response = await axios.post(
        "https://fakestoreapi.com/users",
        newUser
      );

      setuser([
        ...user,
        {
          ...user,id: response.data.id,
          
        }
      ]);
    }
    setname("")
    setemail("")
    setphone("")
  };

  const handledelte=async(id)=>{
   await axios.delete(`https://fakestoreapi.com/users/${id}`) // used back liertal to pass id along with user
   setuser(user.filter((user)=>user.id !== id))
  }
 

  const handleedit=(user)=>{
    setname(user.firstname)
    set email(user.email)
    setphone(user.phone)
    seteditid(user.id)
  }
  return (
    <div className="container">
      <h1>User Crud Application</h1>

      <form onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder="enter your name"
          value={name}
          onChange={(e) => setname(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="enter your email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="enter your phone"
          value={phone}
          onChange={(e) => setphone(e.target.value)}
          required
        />

        <button   type="submit"  className={editid !== null ? "" : "adduser-button"}>
          {editid !== null ? "Update user" : "Add user"}
        </button>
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
          {user.map((user) => (
            <tr key={user.id}>
              <td>{user.firstname}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>
                <button onClick={()=>handleedit(user)}>Edit</button>
                <button className='del-button'  onClick={()=>handledelte(user.id)}>delete</button>
              </td>
            </tr>
          ))}
        </tbody>                 
      </table>
    </div>
  );
}

export default App;

