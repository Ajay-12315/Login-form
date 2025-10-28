import React, { useState } from 'react'

export default function Signin() {
    const [islogin,setislogin]=useState(true)
  return (
    <div className='container'>
      <div className='form-container'>
        <div className='form-toggle'>
            <button className={islogin ?'active':""} onClick={()=>setislogin(true)}>Login</button>
           <button className={!islogin ?'active':""} onClick={()=>setislogin(false)}>Signin</button>
        </div>
        {islogin ? <>
        <div className='form'>
            <h2>Login Form</h2>
       <input type='Email' placeholder='Email'/>
       <input type='Password' placeholder='Password'/>
       <a href="#">Forget Password?</a>
       <button>Login</button>
       <p>Not a member?<a href="#" onClick={()=>setislogin(false)}>Signup now</a></p>
        </div>
        </> : <>
        <div className='form'>
                     <h2>Signup Form</h2>
       <input type='Email' placeholder='Email'/>
       <input type='Password' placeholder='Password'/>
       <input type='Password' placeholder='Confirm Password'/>
       <button>Signin</button>
        </div>
        </>}
      </div>
    </div>
  )
}
