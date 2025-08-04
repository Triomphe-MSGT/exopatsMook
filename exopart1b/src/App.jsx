import { useState } from "react";
// import Button from "./components/VoteButton"
// import Display from "./components/VoteDisplay"
// import LeaderMessage from "./components/LeaderMessage"

// const App = () => {
// const [ voteA, setvoteA ] = useState(0)
// const [ voteB, setvoteB ] = useState(0)
// const cvotea = ()=>setvoteA(voteA+1)
// const cvoteb = ()=>setvoteB(voteB+1)
// const dcvoteb = ()=>setvoteB(voteB-1)
// const dcvotea = ()=>setvoteA(voteA-1)

// return(
//     <>
//     <Button label='vote chat' onClick={cvotea}/>
//     <Button label='decrementer vote chat' onClick={dcvotea}/>
//     <Button label='vote chien' onClick={cvoteb}/>
//     <Button label='decrementer vote chien' onClick={dcvoteb}/>
//     <Display label='CHAT ' count={voteA} />
//     <Display label='CHIEN ' count={voteB} />
//     <LeaderMessage voteA={voteA} voteB={voteB}/>
//    </>
// )
// }

// export default App

const History = (props) => {
if (props.allClicks.length == 0) {
return (
<div>
the app is used by pressing the buttons
</div>
)
}
return (
<div>
 button press history: {props.allClicks.join(' ')}
</div>
)
}

const App = () => {
const [left, setLeft] = useState(0)
const [right, setRight] = useState(0)
const [allClicks, setAll] = useState([])

const handleLeftClick = () => {
setAll(allClicks.concat('L'))
setLeft(left + 1)
}

const handleRightClick = () => {
setAll(allClicks.concat('R'))
setRight(right + 1)
}

return (
<div>
{left}
<button onClick={handleLeftClick}>left</button>
<button onClick={handleRightClick}>right</button>
{right}
<History allClicks={allClicks} />
</div>
)
}

export default App;
