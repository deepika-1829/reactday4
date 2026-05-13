import React, { useState } from 'react';
import { Timeline, Button } from 'antd';

const App2 = () => {

  let [status, setStatus] = useState("Created");

  return (

    <div>

      <Timeline
        items={[
          {
            color: status === "Created" ? "green" : "gray",
            children: <h1>Created</h1>,
          },
          {
            color: status === "In Progress" ? "blue" : "gray",
            children: <h1>In Progress</h1>,
          },
          {
            color: status === "Testing" ? "orange" : "gray",
            children: <h1>Testing</h1>,
          },
          {
            color: status === "Closed" ? "red" : "gray",
            children: <h1>Closed</h1>,
          },
        ]}
      />

      <Button onClick={() => setStatus("Created")}>
        Created
      </Button>

      <Button onClick={() => setStatus("In Progress")}>
        In Progress
      </Button>

      <Button onClick={() => setStatus("Testing")}>
        Testing
      </Button>

      <Button onClick={() => setStatus("Closed")}>
        Closed
      </Button>

    </div>

  );
};

export default App2;