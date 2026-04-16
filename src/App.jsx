import React from "react";
import ToggleButton from "./Component/ToggleButton";
import Test from "./Component/Test";

const App = () => {
  return (
    <>
      <div className="">
        <div className="flex justify-between p-4 items-center bg-blue-400">
          <h1 className="text-2xl font-bold">Hello world!</h1>
          <div className="flex gap-4">
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Contact</a>
            <a href="">Services</a>
          </div>
          <div className="flex gap-4">
            <ToggleButton />
            <button className="bg-red-500 py-2 px-4 cursor-po">Sign-IN</button>
            <button className="bg-blue-500 py-2 px-4">Log-IN</button>
          </div>
        </div>
      </div>
      <Test />
    </>
  );
};

export default App;
