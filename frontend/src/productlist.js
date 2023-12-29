import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './product_list.css';

const Product_list = () => {
  const location = useLocation();
  const auth = localStorage.getItem('user');

  console.log(JSON.parse(auth).email);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts_list();
  }, []);

  const getProducts_list = async () => {
    let result = await fetch("http://localhost/product_list");
    result = await result.json();
    setProducts(result);
  };

  const deleteProduct = async (id, itm_name) => {
    let result1 = window.confirm("Do you want to delete product " + `"${itm_name}"`);
    if (result1) {
      let result = await fetch(`http://localhost/product_list/${id}`, {
        method: "Delete",
      });
      result = await result.json();
      if (result) {
        getProducts_list();
      }
    }
  };

  const search_handler = async (event) => {
    let key = event.target.value.toUpperCase();
    if (key) {
      let result = await fetch(`http://localhost/search/${key}`);
      result = await result.json();
      if (result) {
        setProducts(result);
      }
    } else {
      getProducts_list();
    }
  };

  return (
    <>
      <div className="main_div">
        <div className="product_list-div">
          <div className="product_list_heading">
            <h1>Product List</h1>
            <input onChange={search_handler} id="search_box" type="search" placeholder="Search" />
          </div>
          <div className="product_list">
            <ul className="list_heading">
              <li>S.No</li>
              <li>Product Name</li>
              <li>Company</li>
              <li>Price</li>
              <li>Quantity</li>
              <li>Sell</li>
              {JSON.parse(auth).email === "abhishek.verma21b@gmail.com" && (
                <>
                  <li>Update</li>
                  <li>Delete</li>
                </>
              )}
            </ul>
            {products.length > 0 ? (
              products.map((item, index) => (
                <ul className="list_name" key={item._id}>
                  <li>{index + 1}</li>
                  <li>{item.name}</li>
                  <li>{item.company}</li>
                  <li>{item.price}</li>
                  <li>{item.quantity}</li>
                  <li>
                    <Link to={"/sell/" + item._id}>
                      <button>Sell</button>
                    </Link>
                  </li>
                  {JSON.parse(auth).email === "abhishek.verma21b@gmail.com" && (
                    <>
                      <li>
                        <Link to={"/update/" + item._id}>Update</Link>
                      </li>
                      <li>
                        <button onClick={() => deleteProduct(item._id, item.name)}>Delete</button>
                      </li>
                    </>
                  )}
                </ul>
              ))
            ) : (
              <h1>No Products Found</h1>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Product_list;
