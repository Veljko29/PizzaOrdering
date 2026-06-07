import React from 'react'
import { useState } from 'react'
import classes from './login.module.css'
import {useDispatch,useSelector} from 'react-redux'
import {Link, useNavigate} from 'react-router-dom'
import img from '../../assets/womaneating2.jpg'
import { login } from '../../redux/authSlice'
import Navbar from '../navbar/Navbar'
const Login = () => {
  const {products} = useSelector((state) => state.cart)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogin = async(e) => {
      e.preventDefault()
      let valid = true; // Varijabla za praćenje ispravnosti unesenih podataka

    // Provera unesenih podataka
    if (email.trim() === '' || password.trim() === '') {
      valid = false;
      alert('Fill in all fields!');
    }
    if(valid) {
      try {
        const res = await fetch(`http://localhost:8080/auth/login`, {
          headers: {
            'Content-Type': 'application/json'
          },
          method: "POST",
          body: JSON.stringify({email, password})
        })
        if (!res.ok) {
          alert('Wrong data!');
          return;
        }


        const data = await res.json()
        console.log(data)
        dispatch(login(data)) // {userInfo, token}
        navigate("/")
        alert('Success login!');
        return
      } catch (error) {
        setError(true)
        setTimeout(() => {
          setError(false)
        }, 3000)

      }
    }
  }

  return (
    <div className={classes.loginContainer}>
      <div className={classes.loginWrapper}>
        <Navbar />
        <div className={classes.loginLeftSide}>
          <img src={img} className={classes.leftImg}/>
        </div>
        <div className={classes.loginRightSide}>
          <h2 className={classes.title}>Login</h2>
          <form onSubmit={handleLogin} className={classes.loginForm}>
            <input type="email" placeholder='Type email' onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder='Type password' onChange={(e) => setPassword(e.target.value)}/>
            <button className={classes.submitBtn}>Login</button>
            <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
          </form>
          {
            error && <div className={classes.errorMessage}>
                 Wrong credentials! Try different ones
            </div>
          }
        </div>
      </div>
    </div>
  )
}

export default Login
