import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'antd';
import Loader from './Loader';


{/*
import React, { useState } from 'react';
import { Button, Modal } from 'antd';
 
const App = () => {
 
  const [isModalOpen, setIsModalOpen] = useState(false);
 
  const [bookname, setBookname] = useState("");
  const [code, setCode] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
 
  const [books, setBooks] = useState([]);
 
  const showModal = () => {
    setIsModalOpen(true);
  };
 
  const handleOk = () => {
 
    const obj = {
      bookname,
      code,
      price,
      qty
    };
 
    setBooks([...books, obj]);
 
    setIsModalOpen(false);
 
    setBookname("");
    setCode("");
    setPrice("");
    setQty("");
  };
 
  const handleCancel = () => {
    setIsModalOpen(false);
  };
 
  return (
    <div style={{ padding: "20px" }}>
 
      <Button type="primary" onClick={showModal}>
        Add Book
      </Button>
 
      <Modal
        title="Book Form"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
 
        <input
          type="text"
          placeholder="Enter Book Name"
          value={bookname}
          onChange={(e) => setBookname(e.target.value)}
        />
 
        <br /><br />
 
        <input
          type="text"
          placeholder="Enter Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
 
        <br /><br />
 
        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
 
        <br /><br />
 
        <input
          type="number"
          placeholder="Enter Qty"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
 
      </Modal>
 
      <hr />
 
      <h2>Book List</h2>
 
      {
        books.map((b, index) => (
          <div key={index}>
            <h3>{b.bookname}</h3>
            <p>Code : {b.code}</p>
            <p>Price : {b.price}</p>
            <p>Qty : {b.qty}</p>
            <hr />
          </div>
        ))
      }
 
    </div>
  );
};
 
export default App;
 */}

 
const App = () =>
 
  {
 
    let [users,setUsers]=useState([]);
  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));

  }, []);
 
    return(<>
   
   
   {
        users.length < 0 ?

          users.map((user) => (
            <div key={user.id}>

              <h1>{user.name}</h1>
              <h1>{user.username}</h1>
              <h1>{user.email}</h1>

            </div>
          ))

          :

          <Loader />
      }
 
 
    </>)
  }
  export default App;