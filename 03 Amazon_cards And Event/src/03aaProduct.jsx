import "./03aaProduct.css"
import Price from "./03acprice";

function Product({title,idx}){
    let oldPrice=["12,499","11,999","1,599","599"]
    let newPrice=["8,499","6,999","599","200"]
    let descriptions=[["8,000 DPI","5 Programmable button"],["intutive surface","design for ipad pro"],["design for ipad pro","intutive surface"],["wireless","Opatical orientation"]]
    return (
        <div className="Product">
            <h4>{title}</h4>
            <p>{descriptions[idx][0]}</p>
            <p>{descriptions[idx][1]}</p>
            <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]}/>
        </div>
    );
}
export default Product;