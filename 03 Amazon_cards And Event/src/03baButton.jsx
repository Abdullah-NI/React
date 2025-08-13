function handleClick(){
    console.log("hello ")
}
function handleMouseOver(){
    console.log("Byeeeeee");
}
function handleDbClick(){
    console.log("you double clicked");
}
export default function Button(){
    return (
        <div>
            <button onClick={handleClick}>clicl me!</button>
            <p onClick={handleMouseOver}>this para for event demo</p>
            <p onMouseOver={handleMouseOver}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam perspiciatis, expedita commodi dolores, minima quae id deleniti distinctio voluptate nihil debitis enim quibusdam adipisci qui maxime architecto. Dolore, eaque perspiciatis!o</p>
            <button onDoubleClick={handleDbClick}>double click</button>
        </div>
    );
}