
function Button (){
    let count = 0;

    const handleClick = (name) => {
        if(count < 3 ) {
            count++;
            console.log(`${name} you clicked me ${count} times/s`);
        }
        else if (count <= 4){
            console.log(`${name} its enough `)
        }
        else {
            console.log(`${name} stop clicking me`);
        }
    }
    return (
        <button onClick={(name) => handleClick("sasi") }>click</button>
    )
}

export default Button;