import React,  {useState , useEffect , useRef} from 'react';

function MyComRef(){
        // ref always rrturn a object from intial state , means current 
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);


    function clearAll(){
            inputRef1.current.style.backgroundColor ="";
         inputRef1.current.style.backgroundColor ="";
         inputRef1.current.style.backgroundColor ="";

    }

    function handleClick1(){
         clearAll();
         inputRef1.current.focus();
         inputRef1.current.style.backgroundColor ="yellow";
    }

    function handleClick2(){
        clearAll()
         inputRef2.current.focus();
        
         inputRef2.current.style.backgroundColor ="yellow";
        
    }

    function handleClick3(){
        clearAll();
         inputRef3.current.focus();
         
         inputRef3.current.style.backgroundColor ="yellow";
    }
    return (
        <>
        <div>
            <button onClick={handleClick1}>Click me</button> <br />
            <input ref={inputRef1} />
        </div>
        <div>
            <button onClick={handleClick2}>Click me</button> <br />
            <input ref={inputRef2} />
        </div>
        <div>
            <button onClick={handleClick3}>Click me</button> <br />
            <input ref={inputRef3} />
        </div>
    </>
    )
}
export default MyComRef;  