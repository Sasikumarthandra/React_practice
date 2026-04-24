import React , { useState } from 'react';

function FavBikes(){

   const [bikes,setBikes] = useState([]);
   const [bikeyear,setBikeYear] = useState(new Date().getFullYear());
   const [bikemake,setBikeMake] = useState("");
   const [bikemodel,setBikeModel] = useState("");

   function handleAddBike(){
       const newBike = { 
                         year:bikeyear,
                         make:bikemake,
                         model:bikemodel
                 };

        setBikes(b => [...b,newBike]);

        setBikeYear(new Date().getFullYear());
        setBikeMake("");
        setBikeModel("");
   }
   function handleRemoveBike(index){
            setBikes(b => b.filter((_, i) => i !== index))
   }
   function handleYear(event){
        setBikeYear(event.target.value);

   }
   function handleMake(event){
      setBikeMake( event.target.value);
   }

   function handleModeal(event){
     setBikeModel(event.target.value);

   }

   return (
            <div>
                <p>Fav bike of mine</p>
                <ul>
                    {bikes.map((bike,index) => 
                        <li key={index} onClick={() => handleRemoveBike(index)}>
                            {bike.year} {bike.make} {bike.model}
                        </li>
                    )}
                </ul>
                <input type="number" value={bikeyear} onChange={handleYear} /><br/>
                <input type="text" value={bikemake} onChange={handleMake} placeholder ="add car make"/><br/>
                <input type="text" value={bikemodel} onChange={handleModeal}  placeholder='add car model'/> <br/>
                <button onClick={handleAddBike}>Add Bike</button>
            </div>
   )
}
export default FavBikes;