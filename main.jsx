import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));
function JsxCard(){
return(
    <div className="card">
        <nav className="navbar">
            <img className="logo" src="./src\assets\react.svg" alt=""/>
            <h1 className="heading">Rules of JSX</h1>
        </nav>
        <ul className="list">
            <li>Must have enclose jsx in a root elemnt</li>
            <li>close the tags properly</li>
            <li>use className</li>
            <li>use camelcase</li>
            <li>use  js curly braces</li>
        </ul>
    </div>
);
}
root.render(<JsxCard/>)