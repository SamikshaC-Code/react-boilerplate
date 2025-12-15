import Icon from "../Icon/icon";
    const Product = (props)=>{
const _product = [{name:'bangle', color:'blue', price:200},{name:'customised', color:'red', price:1000}];
{
    _product.map(_prd=>
            <div>
             <Product_card name={_prd}/>
            <div class="prd_container" onClick={}
            style=" display: flex; flexDirection: column; justifyContent: center;">
            <img src={propTypes.imgsource}/>
            </div>
            <div style=" display: flex; flexDirection: row; justifyContent: center;">
            <label>{name}</label>
            <Icon name="Wishlist"/>
            <label>{price}</label>
            <input type="button" placeholder="Buy Now"/>
            </div>
          </div>
          
        )
}
};

export default Product;