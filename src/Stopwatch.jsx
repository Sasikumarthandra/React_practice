import React , {useState , useEffect ,useRef} from 'react'

function Stopwatch(){
   
    const [isRunning,setIsRunning] = useState(false);
    const [elpasedTime ,setElpasedTime] = useState(0);
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0); // stopwatch stop get the curent time stored as ref

    useEffect(() =>{

        if(isRunning){
            intervalIdRef.current = setInterval(() =>{
                setElpasedTime(Date.now() - startTimeRef.current) // gives the elpased time
            },10);
        }

        return () => {
            clearInterval(intervalIdRef.current);
        }
        
    },[isRunning]);

    function start(){
       setIsRunning(true);// then update ref - its not cause re-render
       startTimeRef.current = Date.now() - elpasedTime;

    }

    function stop(){
        setIsRunning(false)
    }

    function reset(){
        setElpasedTime(0);
        setIsRunning(false);
        startTimeRef.current = 0;

    }

    function formatTime(){

     let hours = Math.floor(elpasedTime / (1000 * 60 * 60));
     let minutes = Math.floor(elpasedTime / (1000 * 60 )% 60);
     let seconds = Math.floor(elpasedTime / (1000) % 60);
     let milliseconds = Math.floor((elpasedTime % 1000) / 10);
      
     hours = String(hours).padStart(2,"0");
     minutes = String(minutes).padStart(2,"0");
     seconds = String(seconds).padStart(2,"0");
     milliseconds = String(milliseconds).padStart(2,"0");

     return `${minutes}: ${seconds}: ${milliseconds}`;
    


    }

    return (
        <> 
          <div className='stopwatch'>
             <div className='displayTime'>{formatTime()}</div> 
                <div className='controls'>
                    <button className='start-btn' onClick={start}>Start</button>
                    <button className='stop-btn' onClick={stop}>stop</button>
                    <button className='reset-btn' onClick={reset}>reset</button>
                </div>
          </div>
        </>
    )
}
export default Stopwatch;