import React, { useState } from 'react'
import classes from './navbar.module.css'
import { Link, useNavigate } from 'react-router-dom'
import {AiOutlineUser, AiOutlineShoppingCart} from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/authSlice'
import { resetCart } from '../../redux/cartSlice'
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const {products} = useSelector((state) => state.cart)
  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleUserClick = () => {
    if (user) {
      alert('First Logout!');
    } else {
      navigate('/login');
    }
  };


window.onscroll = () => {
  setIsScrolled(window.scrollY === 0 ? false : true )
  return () => {window.onscroll = null}
}
const handleFoodClick = () => {
  navigate('/#foods');
};
 /*const handleFooterClick = () => {
  navigate('/#faq');
};*/
const handleLogout = () => {
  if(!user) {
    alert('First Log in!')
    navigate('/login')
  }
  else {
  dispatch(resetCart());
  dispatch(logout())
  navigate('/login')
  }
}
  return (
    <div className={classes.container}>
    <div className={classes.wrapper}>
    <div className={classes.left}>
        <Link to='/' className={classes.title}>Roma</Link>
    </div>
    <div className={classes.center}>
        <ul className={classes.list}>
            <li className={classes.listItem}>
                <a href="/">Home</a>
          </li>
          <li className={classes.listItem}>
                <a href="#foods" onClick={handleFoodClick}>Foods</a>
          </li>
          <li className={classes.listItem}>
                <a href="#faq">FAQ</a>
          </li>
          <li className={classes.listItem}>
                <Link to='/create'>Create</Link>
          </li>
        </ul>
    </div>
    <div className={classes.right}>
    <div onClick={handleUserClick}>
        <AiOutlineUser className={classes.userIcon}/>
        </div>
        <Link to='/cart' className={classes.cartContainer}>
            <AiOutlineShoppingCart className={classes.cartIcon}/>
            <div className={classes.cartQuantity}>{products.length}</div>
        </Link>
        <button onClick={handleLogout} className={classes.logout}>Logout</button>
    </div>
    </div>
    </div>
  )
}

export default Navbar
