import React, {useState} from 'react';

function FavCar(){
    const [car,setCar] = useState({year:2025,
                                   model:"Q4",
                                   make:"BMW"});

     function handleYear(event){
        setCar(c => ({...c , year:event.target.value}))
     }

     function handleModel(event){
        setCar(c => ({...c , model:event.target.value}))
     }

     function handleMake(event){
        setCar(c => ({...c , make:event.target.value}))
     }
    return(
        <div>
            <p>My Fav CAR :{car.year} {car.model} {car.make} </p>

            <input type="number" value = {car.year} onChange={handleYear}></input><br></br>
            <input type="text" value = {car.model} onChange={handleModel}></input><br></br>
            <input type="text" value = {car.make} onChange={handleMake}></input>
        </div>
    )
}
export default FavCar;