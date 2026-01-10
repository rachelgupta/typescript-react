import React,{useState, useEffect} from 'react';
import './style.css';



const Counter: React.FC = () =>{
    const [count,setCount] = useState(0);

    useEffect(() =>{
        console.log("Counter Mounted");
        return function(){
            console.log("Counter Unmounted");
        }
    },[]);  

    useEffect(()=>{
        console.log("Count Updated:", count);

        return ()=>{
            console.log("Cleanup for count:", count);
        }
    },[count]);

    const handleInc = () =>{
        setCount(count+1);
    }

    const handleDec = () =>{
        if(count==0) return;
        setCount(count-1);
    }

    return (
        <div className="counter-container">
            <h1>{count}</h1>
            <button onClick={handleInc} style={{background:"lightgreen"}}>Inc</button>
            <button onClick={handleDec} style={{background:"tomato"}}>Dec</button>
        </div>
    );
}

export default Counter;