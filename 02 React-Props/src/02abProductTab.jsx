import Product from './02aaProduct.jsx';

function ProductTab(){
    let options=["hi-tech","durable","fast"]
    let option2={a:"hi-tech",b:"durable",c:"fast"};
    return(
        <>
        {/* <Product title="phone" price={30000} feature={options} features={option2}/> */}
         <Product title="phone" price={30000} feature={options} features={{a:"hi-tech",b:"durable"}}/>
         
         <Product title="laptop" price={50000}/>
         <Product title="pen" price={20}/>
        </>
    )
}
export default ProductTab;