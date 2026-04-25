import PropTypes from 'prop-types'

 function List(props){

    // const fruits = [
    //                 { id: 1, name: "apple", calories: 25 },
    //                 { id: 2, name: "banana", calories: 30 },
    //                 { id: 3, name: "watermelon", calories: 80 },
    //                 { id: 4, name: "pineapple", calories: 125 },
    //                 { id: 5, name: "orange", calories: 60 },
    //                 { id: 6, name: "lemon", calories: 15 },
    //                 ];
                      
    //fruits.sort((a,b) => a.name.localeCompare(b.name));
    //fruits.sort((a,b) => b.name.localeCompare(a.name));

    //fruits.sort((a,b) => a.calories - b.calories);

    //filters method -- return new array store in a variable

    //const lowCal = fruits.filter(fruit => fruit.calories > 30);
   
    const catagory = props.catagory;
    const itemLists = props.items;

    const listIteams = itemLists.map((item => <li key = {item.id}>
                                                     {item.name}: &nbsp;
                                                    <b>: {item.calories}</b></li>))

    return(
        <>
          <h1 className='catorgy'>{catagory}</h1>
          <ol className='itam'>{listIteams}</ol> 
          </>
    );
 }
 List.propTypes = {
    catagory: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({id: PropTypes.number,
                                              name:PropTypes.string,
                                              calories:PropTypes.number}))
 }
 List.defaultProps ={
    catagory:"Guest",
    items : [],
 }
 export default List