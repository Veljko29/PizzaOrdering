import React from 'react'
import { useState } from 'react'
import { Link, useLocation, useNavigate} from 'react-router-dom'
import { useSelector } from 'react-redux'
import classes from './foodCatalog.module.css'
import { useEffect } from 'react'
//import {useHistory} from 'react-router'

const FoodCatalog = () => {
  const [filteredFoods, setFilteredFoods] = useState([])
  const location = useLocation()
  const foodEndpoint = location.pathname.split('/')[2] //clan 2 u nizu je ta hrana
  const { token } = useSelector((state) => state.auth)
const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      alert('First Log in!'); // Poruka upozorenja
      navigate('/login') // Redirekcija na login stranicu
      return; // Prekid izvršavanja useEffect-a
    }

    const fetchFoodType = async () => {
      const res = await fetch(`http://localhost:8080/product?category=${foodEndpoint}`, { //dace nam npr sve pizza producte
        headers: {
          "Authorization": `Bearer ${token}`
        }
      })

      const data = await res.json()
      //console.log(data)

      setFilteredFoods(data)
    }
    fetchFoodType()
  }, [foodEndpoint])
  return (
    <div className={classes.container}>
      <div className={classes.wrapper}>
        {filteredFoods?.length !== 0 && <h2 className={classes.title}>Choose {foodEndpoint}:</h2>}
        <div className={classes.foods}>
          {filteredFoods.length !== 0 ? filteredFoods.map((f) => (
            <Link to={`/food/${f._id}`} key={f._id} className={classes.food}>
              <div className={classes.imgContainer}>
                <img src={`http://localhost:8080/images/${f?.img}`} className={classes.foodImg} />
              </div>
              <div className={classes.foodDetails}>
                <h4 className={classes.foodTitle}>{f?.title}</h4>
                <span className={classes.price}><span>€</span> {f?.price}</span>
              </div>
            </Link>
          )) : <h1 className={classes.noQuantity}>No {foodEndpoint} right now</h1>}
        </div>
      </div>
    </div>
  )
}

export default FoodCatalog
