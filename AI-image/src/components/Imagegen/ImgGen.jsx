import React, { useRef, useState } from 'react'
import "./ImgGen.css"
import default_image from '../assets/helloimg.png'
const ImgGen = () => {

  const [image, setImage] = useState("/")
  const inputRef = useRef(null)

  async function imageaGenerator() {
    if (inputRef.current.value === "") {
      return 0;
    }
    const response = await fetch(
      "https://api.together.xyz/v1/images/generations",
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization:
            "Bearer tgp_v1_uKG0gPBGmlkFf0giI4PrR2UVc_YacGT_0sbA5llI3PA",
          "User-Agent": "Chrome",
        },
        body: JSON.stringify({
           model: "stabilityai/stable-diffusion-2-1",
          prompt: `${inputRef.current.value}`,
          n: 1,
          size: "450x450",
        }),
      }
    );
    let data = await response.json();
    console.log(data)
  }


  return (
    <div className='ai-image'>
      <div className="heading">
        <h1>AI Image <span>Generator</span></h1>
        <div className="image">
          <img className='firstimage' src={image === "/" ? default_image : image} alt="image" />
        </div>
        <div className="search">
          <input type="text" ref={inputRef} className='searchinput' placeholder='Describe here what do you want' />
          <div className="generate-btn" onClick={() => { imageaGenerator() }}>Generate</div>
        </div>
      </div>
    </div>
  )
}

export default ImgGen
