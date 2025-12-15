import Home from "./Home.png";
import Shop from "./Shop.png";
import AboutUs from "./AboutUs.png";
const Icon=(props)=>
{
    const {name} = props;

    let imageSource="";
    switch(name){
        case 'Home':
            imageSource = "./Home.png";
            break;
        case 'Shop':
            imageSource = './Shop.png';
            break;
        case 'AboutUs':
            imageSource = './AboutUs.png';
            break;

        
    }

    return (
        <img src={imageSource}/>
    );
};
export default Icon;