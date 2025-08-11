import React, { useState } from "react";
import Block from "../components/Block";


const Board: React.FC = ()=>{

    const [state, setState] = useState(Array(9).fill(null));
    const [currentTurn, setCurrentTurn] = useState("X");

    const handleBlockClick = (index: number)=>{
        console.log(index)
    }

    return <div className=" flex items-center justify-center min-h-screen ">
       <div className="w-1/2 rounded-2xl">
         <div className="flex items-center justify-center">
          <div><Block onClick={() =>handleBlockClick(0)}  value={state[0]}/></div>
          <div><Block onClick={() =>handleBlockClick(1)} value={state[1]}/></div>
          <div><Block onClick={() =>handleBlockClick(2)} value={state[2]}/></div>
        </div>
        <div className="flex items-center justify-center">
           <div><Block onClick={() =>handleBlockClick(3)} value={state[3]}/></div>
           <div><Block onClick={() =>handleBlockClick(4)} value={state[4]}/></div>
           <div><Block onClick={() =>handleBlockClick(5)} value={state[5]}/></div>
        </div>
        <div className="flex items-center justify-center">
           <div><Block onClick={() =>handleBlockClick(6)} value={state[6]}/></div>
           <div><Block onClick={() =>handleBlockClick(7)} value={state[7]}/></div>
           <div><Block onClick={() =>handleBlockClick(8)} value={state[8]}/></div>
        </div>
       </div>
    </div>
}

export default Board;