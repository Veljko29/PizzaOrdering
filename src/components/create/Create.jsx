import React from 'react'
import classes from './create.module.css'
import { AiOutlineCloseCircle } from 'react-icons/ai'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Create = () => {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [category, setCategory] = useState("")
  const [image, setImage] = useState("")
  const [price, setPrice] = useState("")
  const [review, setReview] = useState("")
  const navigate = useNavigate()
  // we get the auth slice from the entire state, which(auth slice)
  // is the userInfo and the token
  const { token,user} = useSelector((state) => state.auth)

  const onChangeFile = (e) => {
     setImage(e.target.files[0])
  }

  const handleCloseImg = () => {
     setImage('')
  }

  const handleCreateProduct = async(e) => {
    let valid = true;
   e.preventDefault()
   if (!user.isAdmin) {
    alert('You are not admin!')
    // Ako korisnik nije administrator, prekini funkciju i ne dodaj proizvod
    return;
  }
  if (title.trim() === '' || desc.trim() === '' || category.trim() === '' || image.trim || price.trim() === '' || review.trim() === '') {
    valid = false;
    alert('Fill in all fields!');
  }
  if(valid) {
   try {
    const formData = new FormData()
    let filename = null

    if(image) {
      filename = Date.now() + image.name /*Date.now se menja svaki milisekund */
      formData.append("filename",filename)
      formData.append("image",image)

      await fetch(`http://localhost:8080/upload/image`, {
        headers: {
          "Authorization": `Bearer ${token}`
        },
        method: "POST",
        body: formData
      })

    }

    //upload product
    const res = await fetch(`http://localhost:8080/product`,{
      headers: {
        'Content-type':'application/json',
        'Authorization' : `Bearer ${token}`
      },
      method:'POST',
      body: JSON.stringify ({
        title,
        desc,
        category,
        img: filename,
        price,
        review
      })
    })
    const food = await res.json()

    navigate(`/food/${food._id}`)

   } catch (error) {
    console.error(error.message)
   }
  }
  }

  return (
    <div className={classes.container}>
      <div className={classes.wrapper}>
        <h2 className={classes.title}>Create food</h2>
        <form onSubmit={handleCreateProduct} encType="multipart/form-data"/*send images to motor */ >
        <div className={classes.inputWrapper}>
          <label>Title:</label>
          <input type="text"
          placeholder='Title...'
          className={classes.input}
          onChange={(e) => setTitle(e.target.value)}/>
        </div>
        <div className={classes.inputWrapper}>
          <label>Description:</label>
          <input type="text"
          placeholder='Description...'
          className={classes.input}
          onChange={(e) => setDesc(e.target.value)}/>
        </div>
        <div className={classes.inputWrapper}>
          <label>Category:</label>
          <input type="text"
          placeholder='Category...'
          className={classes.input}
          onChange={(e) => setCategory(e.target.value)}/>
        </div>
        <div className={classes.inputWrapperImage}>
          <label htmlFor="image" className={classes.labelFileInput}>Image: <span>Upload here</span></label>
          <input type="file"
          id="image"
          placeholder='Image...'
          className={classes.input}
          onChange={onChangeFile}
          style={{display: 'none'}}
          />
          {image && <p className={classes.imageName}>{image.name} <AiOutlineCloseCircle onClick={handleCloseImg} className={classes.closeIcon}/></p>}
        </div>
        <div className={classes.inputWrapper}>
            <label>Price: </label>
            <input type="number"
              step={0.01} /*povecava se za 0.1 */
              placeholder='Price...'
              className={classes.input}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className={classes.inputWrapper}>
            <label>Review: </label>
            <input type="number"
              step={0.1} /*pomeranje koraka za 0.1*/
              min={1}
              max={5}
              placeholder='Review...'
              className={classes.input}
              onChange={(e) => setReview(e.target.value)}
            />
          </div>
          <div className={classes.buttonWrapper}>
            <button type="submit" className={classes.submitBtn}>
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Create
