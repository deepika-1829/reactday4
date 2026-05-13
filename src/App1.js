import React, { useState } from 'react';
import { Button, Input, notification } from 'antd';
import 'antd/dist/reset.css';
 
const App1 = () => {
 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
 
  const [api, contextHolder] = notification.useNotification();
 
  const saveData = () => {
 
    // validation
    if (name === "" || email === "") {
 
      api.error({
        message: 'Error',
        description: 'Please fill all fields',
        duration: 3,
      });
 
      return;
    }
 
    // create object
    const user = {
      name: name,
      email: email
    };
 
    // store in local storage
    localStorage.setItem("userinfo", JSON.stringify(user));
 
    // success notification
    api.success({
      message: 'Success',
      description: 'Data stored in local storage successfully',
      duration: 3,
    });
 
    // clear fields
    setName("");
    setEmail("");
  };
 
  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
 
      {contextHolder}
 
      <h2>User Form</h2>
 
      <Input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
 
      <Input
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
 
      <Button type="primary" onClick={saveData}>
        Save Data
      </Button>
 
    </div>
  );
};
 
export default App1;