/* onchange = event handler primirily used in fromelements
              includes or delete 
              <input> <radio> <textarea> <comment> <select>
              triggers function each time value of the input changes
*/

import { useState } from "react";

function MyComponentTwo() {
  const [name, setName] = useState("");
  const [quantity,setQuantity] = useState();
  const [comment,setComment] = useState();
  const [payment,setPayment] = useState();
  const [shipping,setShipping] = useState(); 

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleQuantityChange(event) {
    setQuantity(event.target.value);
  }

  function handleComment(event) {
    setComment(event.target.value);
  }

  function handlePayment(event) {
    setPayment(event.target.value);
  }
  function handleShipping(event) {
    setShipping(event.target.value);
  }

  return (
    <div>
      <input value={name} onChange={handleNameChange} />
      <p>Name: {name}</p>

      <input value={quantity} type ="number" onChange={handleQuantityChange} />
      <p>quantity: {quantity}</p>

      
      <textarea value ={comment} placeholder="leave a comment" onChange={handleComment} />
      <p>text: {comment}</p>

      <select value={payment} onChange={handlePayment}>
        <option value ="">Select a option</option>
        <option value ="visa">VISA</option>
      </select> 
                 
                 <br></br>
                 <br></br>
      <label> 
        <input type= "radio" value="PickUp"
                checked = {shipping === "PickUp"}
                onChange = {handleShipping} />
                pick UP

      </label>
      <br></br>
       <label> 
        <input type= "radio" value="delvery"
                checked = {shipping === "delvery"}
                onChange = {handleShipping} />
            cash on delvery

      </label>
      <p>customer option: {shipping}</p>
    </div>
  );
}

export default MyComponentTwo;
