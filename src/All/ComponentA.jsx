import React,{ useState , useContext, createContext } from "react";
import ComponentB from "./ComponentB";

export const UserContext = createContext();

function ComponentA(){

    const [user,setUser] = useState("Sasikumar");

    return (
        <div className="Box">
              <h1>ComponentA </h1>
              <h2>{`hello :${user}`}</h2>
        <UserContext.Provider value={user}>
            <ComponentB user={user} />
            </UserContext.Provider>
        </div>
    )

    // userCotext - rect hooks alow the pass the value to multiple 
    //level of compoents without passing props
    // provider method
    // consumer method we can access

}
export default ComponentA;