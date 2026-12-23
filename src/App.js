
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [user, setuser] = useState([]);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");
  const [editid, seteditid] = useState(null);

  // FETCH USERS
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
      .catch((error) => console.log(error));
  }, []);

  // CREATE AND UPDATE
  const handlesubmit = async (event) => {
    event.preventDefault();

    const newUser = {
      username: name,
      email: email,
      phone: phone
    };

    try {
      if (editid !== null) {
        await axios.put(
          `https://fakestoreapi.com/users/${editid}`,
          newUser
        );

        setuser((prev) =>
          prev.map((u) =>
            u.id === editid
              ? { ...u, firstname: name, email, phone }
              : u
          )
        );

      } else {
        const response = await axios.post(
          "https://fakestoreapi.com/users",
          newUser
        );

        setuser((prev) => [
          ...prev,
          {
            id: response.data.id,
            firstname: name,
            email,
            phone
          }
        ]);
      }

      setname("");
      setemail("");
      setphone("");
      seteditid(null);

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE USER
  const handledelte = async (id) => {
    try {
      await axios.delete(
        `https://fakestoreapi.com/users/${id}`
      );

      setuser((prev) =>
        prev.filter((u) => u.id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT USER
  const handleedit = (user) => {
    setname(user.firstname);
    setemail(user.email);
    setphone(user.phone);
    seteditid(user.id);
  };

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

        <button
          type="submit"
          className={editid !== null ? "" : "adduser-button"}
        >
          {editid !== null ? "Update user" : "Add user"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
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
                <button onClick={() => handleedit(user)}>
                  Edit
                </button>

                <button
                  className="del-button"
                  onClick={() => handledelte(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
