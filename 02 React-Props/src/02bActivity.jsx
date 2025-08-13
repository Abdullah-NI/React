function MsgBox({userName="anonymus",textColor="pink"}){
    return(
        <h1 style={{color:textColor}}>Hello, {userName}</h1>    
    );
}
export default MsgBox;