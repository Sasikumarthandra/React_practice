import React, { useState , useEffect} from 'react';

function MyCompoUseE(){
      
  const[width,setWidth] = useState(window.innerWidth);
  const[height,setHeight] = useState(window.innerHeight);
 
  useEffect(() => {
     window.addEventListener("resize",handleSize);

     return () => {
        window.removeEventListener("resize",handleSize)
     }
  },[]);

  useEffect (() => {
    document.title = `Size: ${width}*${height}`;
  })


  function handleSize(){
     setWidth(window.innerWidth);
     setHeight(window.innerHeight);
  }

  return (
        <>
        <p>width of dom : {width}px</p>
        <p>height od dom : {height}px</p>
        </>
  )


    // const [count,setCount] = useState(0);
    // const [color,setColor] = useState();
    
    // useEffect(() => {
    //     document.title = `count ${count} ${color}`
    // },[count, color])
    // function addCount(){
    //      setCount(c => c + 1);
    // }
    // function substract(){
    //     setCount(c => c-1);
    // }
    // function changeColor(){
    //     setColor(c => c === "green" ? "red" : "green")
    // }
    // return(
    //      <>
    //      <p style={{color: color}}>Count : {count}</p>
    //      <button onClick={addCount}>add</button>
    //       <button onClick={substract}>sub</button>
    //       <button onClick={changeColor}>change color</button>
    //      </>
    // )
}
export default MyCompoUseE;