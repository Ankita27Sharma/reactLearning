import { useState } from "react";
import { Fragment } from "react/jsx-runtime";

interface Props{
 items:string[];
 heading:string;
 onSelectedItem : (item:string) => void
}

function ListGroup({items,heading,onSelectedItem}:Props) {
  
  
  //Hook
  const [selectedIndex,setSlectedIndex] = useState(-1)
  
  //items=[];
  /*const getMessage = () =>{
        return items.length === 0 ? <p>Items not found</p> : null;;
    }*/

  return (
    <>
      <h1>List!</h1>

      {items.length === 0 ? <p>Items not found</p> : null}
      <div className="list-group">
        {items.map((item,index) => (
          <li
            key={item}
            className={selectedIndex === index ? 'list-group-item active':'list-group-item'}
            onClick={() => {setSlectedIndex(index);onSelectedItem(item);}}
          >
            {item}
          </li>
        ))}
      </div>
    </>
  );
}

export default ListGroup;
