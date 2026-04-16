import React from 'react'
import { useState } from 'react';

const Test = () => {
    const [isOn, setIsOn] = useState("ligth");
   
    const toggle = ()=> {
      setIsOn((current)=> current === "light"? "dark": "ligth")
    }

      
  return (
   <>
   <div id = "theme" className="p-10 bg-red-500 w-50 h-50 flex justify-center">
      <button className="bg-blue-700 text-white p-5" onClick={toggle}>
        switch
      </button>
   </div>
   </>
  )
}

export default Test
