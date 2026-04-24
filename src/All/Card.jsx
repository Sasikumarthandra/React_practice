import profilepic from './assets/wolf.jpg'

function Card(){
    return(
       <div className="card">
           <img className="card-image"src={profilepic} alt="profile"></img>
           <h1 className="card-title">GOAT</h1>
           <p className="card-para">They never comeback </p>
       </div>
    );
}

export default Card;