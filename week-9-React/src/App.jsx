import { use, useEffect, useState } from "react";

//conditional rendering
function App() {
  let [counterVisible, setCounterVisible] = useState(true);

  useEffect(function(){
    setInterval(function(){
      setCounterVisible(c => !c)
    }, 5000)
  }, [])
  
  return <div>
  <b>hello world</b>
  {counterVisible ? <Counter></Counter> : null}
  </div>
}

//mounting, re-rendering, unmounting
function Counter(){
  
  const [count, setCount] = useState(0);

  //hooking into the lifecyle events of react
  console.log("counter");


  //guard our set interval from re-renders 
  useEffect(function(props){
    console.log("on mount");
    let clock = setInterval(function(){
      console.log("from inside interval")
    setCount(c =>c + 1);
    },1000);
    return function(){
      console.log("on unmount");
      clearInterval(clock)
    }
    console.log("mounted");
  }, []);    //dependency array, cleanup, fetch inside use effect

  
  return <div>
    <h1 id="text">{count}</h1>
  </div>
}

export default App
