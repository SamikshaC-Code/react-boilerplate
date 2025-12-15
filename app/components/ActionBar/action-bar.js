import SearchBar from 'components/SearchBar';
import Profile from 'components/Profile';
import Wishlist from 'components/Wishlist';
import Cart from 'components/Cart';
const ActionBar=(props)=>
{
    return(
    <>
        <SearchBar/>
        <Profile/>
        <Wishlist/>
        <Cart/>
    </>

    );
};
export default ActionBar;