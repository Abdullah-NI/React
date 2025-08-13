import "./02aaProduct.css"
function Product({title,price=1 ,feature,features}){
    // console.log(props)//is an object , ye tab if ham parametre me probs use karte
    // console.log(props.title)

    // let list=feature.map((feat)=><li>{feat}</li>);

    let styles ={backgroundColor:price>30000? "yellow":""}
    return (
        <div className="Product" style={styles}>
            <h3>{title}</h3>
            <h3>price: {price}</h3>
            <p>{feature}</p>
            {/* <p>{list}</p> */}
            <p>{features ? features.a : "No feature found"}</p>
            {/* <p>{features.a}</p> */}

            {/* conditional */}
            <p>{price > 30000 ? "Discount of 5%" : ""}</p>
            {price >30000 ? <p>Discount of 5%</p>:null}
            {price >30000 && <p>Discount of 5%</p>}

        </div>
    );
}
export default Product;