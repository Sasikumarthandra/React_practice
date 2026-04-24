import React , { useState } from 'react'

function FavFruit(){
   
    const [foods, setFoods] = useState(["apple","banana","pineapple"]);

    function handleFruit(){
         
        const newIteam = document.getElementById("foo").value;
                        document.getElementById("foo").value = "";

               setFoods(f => [...f, newIteam]);
    }
    function removeFruit(index){
         setFoods(foods.filter ((_, i) => i !== index))
    }


    return(
        <div>
            <p>List of Fruits</p>
              <ul>
                {foods.map((food, index) => 
                             <li key={index} onClick={() => removeFruit(index)}>
                                {food}
                            </li>)}
              </ul>
              <input type ="text" id="foo" placeholder='enter your fruit'/>
              <button onClick={handleFruit}>Add fruit</button>
        </div>
    )
}
export default FavFruit;