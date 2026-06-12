function Product(props){
    return(<>
    <img src={`http://localhost:3200/uploads/${props.product.file}`} alt="url is not woring" width="100px" height="100px" />
            <h3>{props.product.name}</h3>
            <p>{props.product.price}</p>
    </>);
}
export default Product;