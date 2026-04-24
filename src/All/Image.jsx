
function Image (){
   const imageUrl = './src/assets/wolf.jpg';
   const onclickhandle = (e) => e.target.style.display = "none";
   let onclicky = (e) => e.target.textContent = "gggg"

    return (
        <>
       <img onClick={(e) => onclickhandle(e)} src={imageUrl}></img>
       <h1 onClick ={(e) => onclicky(e)}>bon</h1>
       </>
    );

}
export default Image;