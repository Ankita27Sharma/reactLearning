import { useState } from "react";
import Alert from "./components/Alert";
import ListGroup from "./components/ListGroup";
import Message from "./message";
function App() {
  let items = ["Punjab", "Himachal Pradesh", "Haryana", "Rajasthan"];
  const handleSelectItem = (item :string) => {
    console.log(item);
  }
  

  return (
    <div>
      <ListGroup items={items} heading="States" onSelectedItem={handleSelectItem} />
      <br/>
      <Alert>
        Hello <b>how Are You?</b>
      </Alert>
      
    </div>
  );
}

export default App;
