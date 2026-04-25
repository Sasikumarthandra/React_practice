import ComponentD from "./ComponentD";
import React, {useContext} from "react";
import { UserContext } from "./ComponentA";

function ComponentC(){

 const user = useContext(UserContext);
    
    return (
        <div className="Box">
            <h1>ComponentC</h1>
             <h2>{`again : ${user}`}</h2>
            <ComponentD/>
        </div>
    )
}
export default ComponentC