import './App.css'
import Nav from './navbar';
import Footer from './footer';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Sign_up from './sign-up';
import Privatecomponent from './privatecomponent';
import Login from './login';
import Product_list from './productlist';
import Update_product from './update_product';
import Addproduct from './addproduct'
import Main_page from './mainpage';
import Sell from './sell'
import Sell_details from './sell_details';
function App() {
  
  return (
       <div className='APP'>
        <BrowserRouter>
        <Nav/>
        <Routes>
          <Route element={<Privatecomponent/>}>
          <Route path="/" element={<Main_page/>}></Route>
          <Route path="/product_list" element={<Product_list/>}></Route>
          <Route path="/add" element={<Addproduct/>}></Route>
          <Route path="/update/:id" element={<Update_product/>}></Route>
          <Route path="/sell-details" element={<Sell_details/>}></Route>
          <Route path="/sell/:id" element={<Sell/>}></Route>
          <Route path="/logout" element={<h1>logging out</h1>}></Route>
          <Route path="/profile" element={<h1>Update your profile</h1>}></Route>
     
          </Route>
          <Route path="/login" element={<Login/>}></Route>

          <Route path="/sign_up" element={<Sign_up/>}></Route>
          
        </Routes>
       
        </BrowserRouter>
      
        {/* <Footer/> */}
      
       </div> 
  );
}

export default App;
