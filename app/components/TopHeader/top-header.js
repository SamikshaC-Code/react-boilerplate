import ActionBar from 'components/ActionBar';
import logo1 from '/logo1.png';
const TopHeader=(props)=>
{
    return(
        <div style=" display: flex; flexDirection: row; justifyContent: center">

        <img src={logo1} alt="logo" />

        <ActionBar/>
        </div>

    );
};
export default TopHeader;
