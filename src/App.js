import React from "react";
import { useState } from "react";

function App() {

  // Step 1: state banayi input value ko store kare ke liye 

  const [inputValue, setInputValue] = useState('')

  // Step 2: Event Handler banayage

  const handleInputChange = (e) => {
    //event.target.value se ham current value nikalege
    setInputValue(e.target.value) // State ko update kar diya 
  }

  return (
    <div>
      {/* Step 3: input field ko state se joda (Binding #1:Data->UI) */}
      {/* Step 4: onChange event ko handle karne ke liye function lagayege (Binding #2: UI) */}

      <input
        type="text"
        value={inputValue} //Yeh hai first Binding
        onChange={handleInputChange}//Yeh hai Second Binding

       

      />
       <p> Aap ne likha : {inputValue}</p>


    </div>
  )






  // const handleClick=()=>{
  //   alert("Button Clicked!")
  //   console.log("Button Clicked")
  // }

  // return(
  //   <div>
  //     {/* Notice here onClick not onclick*/}
  //     {/* <button onClick={handleClick}>Click Karo!</button> */}
  //     <button onClick={()=>alert("Hi!")}>Greet</button>
  //   </div>
  // )
}

export default App;