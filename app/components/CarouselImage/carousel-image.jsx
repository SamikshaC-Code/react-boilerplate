import photo1 from "./photo1.png";
import photo2 from "./photo2.png";
import photo3 from "./photo3.png";
const CarouselImage=(props)=>
{
    return(
        <div style=" display: flex; flexDirection: row; justifyContent: center">
        var items=["https://photo1.png","https://photo2.png","https://photo3.png"];
       { items.map(_item=>
        {
            return <img src={_item}/>
        })
    }  
        </div>
    );
};
export default CarouselImage;