import Reat, {useState} from 'react';

function MyComponent(){
   const [name,setName] = useState("guest");
   const [age,setAge]   = useState(0);
   const [isEmployed,setIsEmployed] = useState(false);

   const updateName = () => {
         setName("Sasikumar")
   }
   const updateAge =() => {
      setAge (age + 1);
   }
   const employeStatus =() => {
        setIsEmployed(!isEmployed)
   }
   return (
        <div>
            <p>Name : {name}</p>
            <button onClick={updateName}> set Name</button>

              <p>Age : {age}</p>
            <button onClick={updateAge}> set age</button>

              <p>isemploed : {isEmployed ? "yes" : "no"}</p>
            <button onClick={employeStatus}> employed status</button>
        </div>
   )
}
export default MyComponent;