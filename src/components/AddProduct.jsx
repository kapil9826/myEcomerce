import React, { useState, useEffect } from 'react'
import "./AddProduct.css"

function AddProduct() {
  const [data1, setData1] = useState({
    name: '',
    desc: '',
    price: false,
    minPrice: '',
    maxPrice: '',
    minOrder: '',
    size: '',
    processTime: '',
    deliveryTime: '',
    features: '',
    specs: '',
    export: '',
    custom: '',
    gst: '',
    tags: '',
    mediaType: 'Select Media'
  })

  const handle1 = (e) => {
    const { name, value, type, checked } = e.target
    setData1(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handle2 = () => {
    console.log('Published:', data1)
  }

  const handle3 = () => {
    console.log('Saved as Draft:', data1)
  }

    const [myData1, setMyData1] = useState([])
  const [myTab1, setMyTab1] = useState('All')

  useEffect(() => {
    myHandle1()
  }, [])

  const myHandle1 = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products?limit=7')
      const data = await response.json()
      setMyData1(data)
    } catch (error) {
      console.log(error)
    }
  }

  const myHandle2 = (status) => {
    setMyTab1(status)
  }

  const myHandle3 = (price) => {
    return `Rs.${Math.floor(price * 100)}.00`
  }

  const myHandle4 = (price) => {
    return `Rs.${Math.floor(price * 120)}.00`
  }

  const myHandle5 = (index) => {
    const statuses = ['Published', 'Save as Draft']
    const qualities = ['Good', 'Average']
    return {
      status: statuses[index % 2],
      quality: qualities[index % 2]
    }
  }

  return (
    <div className="cont1">
      <div className="cont2">
        <div className="form-container">
        <div className="row1">
          <div className="col1">
            <label>Product Name</label>
            <input name="name" value={data1.name} onChange={handle1} placeholder="Enter product name" />
          </div>
          <div className="col2">
            <label>Product description</label>
            <input name="desc" value={data1.desc} onChange={handle1} placeholder="Enter description" />
          </div>
        </div>

        <div className="row2">
          <div className="col1">
            <label>Customized Price</label>
            <input type="checkbox" name="price" checked={data1.price} onChange={handle1} />
          </div>
          <div className="col2">
            <label>Product Price Range</label>
            <div className="price1">
              <input name="minPrice" value={data1.minPrice} onChange={handle1} placeholder="Min Price ($)" />
              <input name="maxPrice" value={data1.maxPrice} onChange={handle1} placeholder="Max Price ($)" />
            </div>
          </div>
        </div>

        <div className="row1">
          <div className="col1">
            <label>Minimum Order Quantity *</label>
            <input name="minOrder" value={data1.minOrder} onChange={handle1} />
          </div>
          <div className="col2">
            <label>Product Size</label>
            <input name="size" value={data1.size} onChange={handle1} />
          </div>
        </div>

        <div className="row1">
          <div className="col1">
            <label>Processing Time</label>
            <input name="processTime" value={data1.processTime} onChange={handle1} />
          </div>
          <div className="col2">
            <label>Average delivery Time</label>
            <input name="deliveryTime" value={data1.deliveryTime} onChange={handle1} />
          </div>
        </div>

        <div className="row1">
          <div className="col1">
            <label>Product Features *</label>
            <textarea name="features" value={data1.features} onChange={handle1}></textarea>
          </div>
          <div className="col2">
            <label>Product Specifications *</label>
            <textarea name="specs" value={data1.specs} onChange={handle1}></textarea>
          </div>
        </div>

        <div className="row1">
          <div className="col1">
            <label>Export Capabilities</label>
            <input name="export" value={data1.export} onChange={handle1} />
          </div>
          <div className="col2">
            <label>Customization Availability</label>
            <input name="custom" value={data1.custom} onChange={handle1} />
          </div>
        </div>

        <div className="row1">
          <div className="col1">
            <label>GST Information</label>
            <input name="gst" value={data1.gst} onChange={handle1} />
          </div>
          <div className="col2">
            <label>Tags & Keywords</label>
            <input name="tags" value={data1.tags} onChange={handle1} />
          </div>
        </div>
</div>
        <div className="media-container">
  <h2 className="title">Upload Your Media Files</h2>

  <div className="select-section">
    <label>Select your media type</label>
    <select name="mediaType" value={data1.mediaType} onChange={handle1}>
      <option>Select Media</option>
      <option>Image</option>
      <option>Video</option>
      <option>Document</option>
    </select>
  </div>

  <div className="upload-box">
    <p className="upload-title">Drag your files here or click to upload</p>
    <p className="upload-subtext">
      Support multiple uploads. Media files tagged by type based on dropdown
    </p>
    <p className="upload-subtext">Upload image 5mb or video 2mb</p>
    <div className="upload-preview"></div>
  </div>

  <div className="preview-section">
    <h3>Media Preview</h3>
    <div className="media-items">
      <div className="media-item item1">Image 1</div>
      <div className="media-item item2">Image 2</div>
      <div className="media-item item3">Image 3</div>
      <div className="media-item item4">Brochure (PDF)</div>
      <div className="media-item item5">Video</div>
    </div>
  </div>

  <div className="button-group">
    <button className="btn btn-publish" onClick={handle2}>Publish</button>
    <button className="btn btn-draft" onClick={handle3}>Save as Draft</button>
    <button className="btn btn-cancel">Cancel</button>
  </div>
</div>

 <div className="myClass1">
      <div className="myClass2">
        <h1 className="myClass3">My Product Listings</h1>
        
        <div className="myClass4">
          <button 
            className={`myClass5 ${myTab1 === 'All' ? 'myClass6' : ''}`}
            onClick={() => myHandle2('All')}
          >
            All
          </button>
          <button 
            className={`myClass5 ${myTab1 === 'Published' ? 'myClass6' : ''}`}
            onClick={() => myHandle2('Published')}
          >
            Published
          </button>
          <button 
            className={`myClass5 ${myTab1 === 'Draft' ? 'myClass6' : ''}`}
            onClick={() => myHandle2('Draft')}
          >
            Draft
          </button>
        </div>

        <div className="myClass7">
          <div className="myClass8">
            <div className="myClass9">Product Name</div>
            <div className="myClass9">Min -Price</div>
            <div className="myClass9">Mix-Price</div>
            <div className="myClass9">Status</div>
            <div className="myClass9">Listing Quality</div>
            <div className="myClass9">Actions</div>
          </div>

          {myData1.map((item, index) => {
            const itemData = myHandle5(index)
            return (
              <div key={item.id} className="myClass10">
                <div className="myClass11">
                  <img src={item.image} alt={item.title} className="myClass12" />
                  <span className="myClass13">{item.title.substring(0, 20)}</span>
                </div>
                <div className="myClass14">{myHandle3(item.price)}</div>
                <div className="myClass14">{myHandle4(item.price)}</div>
                <div className="myClass15">
                  <span className={`myClass16 ${itemData.status === 'Published' ? 'myClass17' : 'myClass18'}`}>
                    {itemData.status}
                  </span>
                </div>
                <div className="myClass15">
                  <span className={`myClass16 ${itemData.quality === 'Good' ? 'myClass17' : 'myClass19'}`}>
                    {itemData.quality}
                  </span>
                </div>
                <div className="myClass20">
                  <button className="myClass21">✏️</button>
                  <button className="myClass22">🗑️</button>
                </div>
              </div>
            )
          })}
        </div>

        <button className="myClass23">Publish All Product</button>
      </div>
    </div>


        <footer className="foot1">
          <div className="info1">
            <div className="logo1">BONC</div>
            <div className="links1">
              <div>
                <h4>Product</h4>
                <p>Autocapture</p>
                <p>Data Governance</p>
                <p>Virtual Events</p>
                <p>Virtual Users</p>
                <p>Behavioral Analytics</p>
                <p>Connect</p>
              </div>
              <div>
                <h4>Explore</h4>
                <p>Resources</p>
                <p>Blog</p>
                <p>Documents</p>
              </div>
              <div>
                <h4>OFFICE LOCATION</h4>
                <p>ABC Company, 123 East, 7th Street, St louis 63101</p>
                <h4>News letter</h4>
                <input placeholder="Enter your email address" />
              </div>
            </div>
          </div>
          <div className="contact1">
            <p>bonc@gmail.com</p>
            <p>+91 7654327897</p>
            <p>© 2024 BONC. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default AddProduct
