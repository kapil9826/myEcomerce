import React, { useState } from 'react'
import './Login.css'

function Login({ onClose }) {
  const [tab1, setTab1] = useState('signup1')
  const [data1, setData1] = useState({
    fname: '', mname: '', lname: '', email: '', phone: '', pass: ''
  })
  const [loginData, setLoginData] = useState({ email: '', pass: '' })

  const handleChange1 = (e) => {
    setData1({ ...data1, [e.target.name]: e.target.value })
  }

  const handleLogin1 = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value })
  }

  const mySignup2 = (e) => {
    e.preventDefault()
    console.log('Signup data:', data1)
    alert('Account created successfully!')
    onClose()
  }

  const myLogin1 = (e) => {
    e.preventDefault()
    console.log('Login data:', loginData)
    alert('Login successful!')
    onClose()
  }

  const verify1 = (type) => {
    alert(`${type} verification sent!`)
  }

  return (
    <div className="overlay1" onClick={onClose}>
      <div className="modal1" onClick={(e) => e.stopPropagation()}>
        <button className="close1" onClick={onClose}>×</button>
        
        <div className="tabs1">
          <button 
            className={tab1 === 'login1' ? 'tab1 active1' : 'tab1'}
            onClick={() => setTab1('login1')}
          >
            Login
          </button>
          <button 
            className={tab1 === 'signup1' ? 'tab1 active1' : 'tab1'}
            onClick={() => setTab1('signup1')}
          >
            Create Account
          </button>
        </div>

        {tab1 === 'login1' ? (
          <form className="form1" onSubmit={myLogin1}>
            <div className="field1">
              <label>Email</label>
              <input 
                type="email" 
                name="email"
                placeholder="Enter your email"
                value={loginData.email}
                onChange={handleLogin1}
                required
              />
            </div>
            <div className="field1">
              <label>Password</label>
              <input 
                type="password" 
                name="pass"
                placeholder="Enter your password"
                value={loginData.pass}
                onChange={handleLogin1}
                required
              />
            </div>
            <button type="submit" className="submit1">Login</button>
          </form>
        ) : (
          <form className="form1" onSubmit={mySignup2}>
            <div className="field1">
              <label>First Name</label>
              <input 
                type="text" 
                name="fname"
                placeholder="Enter your full name"
                value={data1.fname}
                onChange={handleChange1}
                required
              />
            </div>
            <div className="field1">
              <label>Middle Name</label>
              <input 
                type="text" 
                name="mname"
                placeholder="Enter your full name"
                value={data1.mname}
                onChange={handleChange1}
              />
            </div>
            <div className="field1">
              <label>Last Name</label>
              <input 
                type="text" 
                name="lname"
                placeholder="Enter your full name"
                value={data1.lname}
                onChange={handleChange1}
                required
              />
            </div>
            <div className="field1">
              <label>Email</label>
              <div className="input1">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Enter your email"
                  value={data1.email}
                  onChange={handleChange1}
                  required
                />
                <button type="button" className="verify1" onClick={() => verify1('Email')}>
                  Verification
                </button>
              </div>
            </div>
            <div className="field1">
              <label>Phone</label>
              <div className="input1">
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="Phone number"
                  value={data1.phone}
                  onChange={handleChange1}
                  required
                />
                <button type="button" className="verify1" onClick={() => verify1('Phone')}>
                  Verification
                </button>
              </div>
            </div>
            <div className="field1">
              <label>Password</label>
              <input 
                type="password" 
                name="pass"
                placeholder="Create a password"
                value={data1.pass}
                onChange={handleChange1}
                required
              />
            </div>
            <button type="submit" className="submit1">Create Account</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default Login
