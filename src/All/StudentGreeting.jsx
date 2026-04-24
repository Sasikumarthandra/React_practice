import PropTypes from 'prop-types'

function StudentGreeting(props){

    const WelcomeMessage    = <h2 className="welcome">welcome 
                                    {props.username}</h2> 

    const log               = <h2 className="msg">
                                please add student info</h2>

      return(
        props.isStudent ?  WelcomeMessage : log
      ); 
}
export default StudentGreeting