import React, {useState} from 'react';
/* 
   updater function - A functin passed an argument to another function
                     eg.setyear(year +1 ) wont work,
                     update function first varibale(c => c+1)
            allow us for safer update based on previous updates

            uses for multiple updates and aschrounous function

            ---general stage {
               taking the current stage calculate the next stage
               set wont tigger update normaly
               react updates has been have in performance
               its taking current stage to next stage on update
            }
        ---updater function{
          its take the pending stage to calculate next stage
          rect kept the updates in a quaqe-data
          during next render -it call at the stage
        }
 */
function UpdateFun(){
    
    const [count,setCount] = useState(0);

    function increment(){
        setCount  (c => c + 1);
    };

    function decrement(){
        setCount  (c => c - 1);
    };

    function reset(){
        setCount  (0);
    };

    return (
        <div>
         <p>Count : {count}</p>
         <button onClick={increment}>Increment</button>
         <button onClick={decrement}>decrement</button>
         <button onClick={reset}>reset</button>
        </div>
    )
}
export default UpdateFun;