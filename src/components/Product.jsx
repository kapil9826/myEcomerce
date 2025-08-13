import React ,{useState} from 'react'
import "./Product.css"
import AddProduct from './AddProduct.jsx'
import Login from "./Login.jsx"

function Product() {
  const myfunction1 = () => {
    console.log('Product selected')
  }

  const myfunction2 = () => {
    console.log('Service selected')
  }
  const [show1, setShow1] = useState(false)

  const openModal1 = () => setShow1(true)
  const closeModal1 = () => setShow1(false)

  return (
    <div className="box1">
      <div className="box2">
        <div className="box3">
          <span>📞 +91 7654327890</span>
          <span>✉️ bonc@gmail.com</span>
        </div>
        <div className="box4">
          <button className="btn1">List Your Business</button>
          <button className="btn2" onClick={openModal1}>Sign In / Sign Up →</button>
        </div>
         {show1 && <Login onClose={closeModal1} />}
      </div>

      <div className="box5">
        <div className="box6">
          <h1 className="logo">BONC</h1>
        </div>
        <div className="box7">
          <span>About US</span>
          <span className="active">Products Listing</span>
          <span>Service</span>
          <span>Categories</span>
          <span>Contact Us</span>
        </div>
        <div className="box8">
          <input className="input1" placeholder="📍 Location" />
          <input className="input2" placeholder="🏷️ Category" />
          <input className="input3" placeholder="Search Product/ Business" />
          <button className="btn3">🔍</button>
        </div>
      </div>

      <div className="box9">
        <div className="box10">
          <span>Product Listings / Add More</span>
        </div>

        <div className="box11">
          <h2>Add New Product / Service</h2>
          <p>List your product or service and make it discoverable to verified buyers on BONC.</p>
        </div>

        <div className="box12">
          <label>
            <input type="radio" name="type" onClick={myfunction1} defaultChecked />
            Products:
          </label>
          <label>
            <input type="radio" name="type" onClick={myfunction2} />
            Services:
          </label>
        </div>

        <div className="box13">
          <div className="field1">
            <label>Industry *</label>
            <select>
              <option>Food & Beverage</option>
            </select>
          </div>
          <div className="field2">
            <label>Categories *</label>
            <select>
              <option>Beverages</option>
            </select>
          </div>
          <div className="field3">
            <label>Sub-Categories *</label>
            <select>
              <option>Fruit Juices</option>
            </select>
          </div>
        </div>

        <div className="box14">
          <button className="btn4">+ Add Multiple Products</button>
        </div>
      </div>
      < AddProduct/>
    </div>
  )
}

export default Product
