import ComponentC from "./ComponentC";

import React, {useContext} from "react";
import { UserContext } from "./ComponentA";

function ComponentB(){
   
     const user = useContext(UserContext);

    return (
        <div className="Box">
            <h1>ComponentB</h1>
            <h2>{`Hello the one : ${user}`}</h2>
            <ComponentC/>
        </div>
    )
}
export default ComponentB;