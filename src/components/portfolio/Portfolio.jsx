import React from 'react'
import './portfolio.css'
import IMG1 from "../../assets/port-image3.png"
import IMG2 from "../../assets/cafena-image2.png"
import IMG3 from "../../assets/crypt3.png"
import { motion } from 'framer-motion'
import { UseScroll } from '../UseScroll'
import IMG4 from "../../assets/Realator1.png"
import IMG5 from "../../assets/blog.png"
import {  reveal} from '../animation'
import IMG6 from "../../assets/estore.png"
import { useState } from 'react'
import cert1 from "../../assets/download.png"
import cert2 from "../../assets/frontend.png"
import cert3 from "../../assets/badge3.png"
import cert4 from "../../assets/badge4.png"
import cert5 from "../../assets/badge6.png"
import cert6 from "../../assets/testdome.png"
import IMG7 from "../../assets/slide7.png"
import IMG8 from "../../assets/cards.png"
import IMG9 from "../../assets/flance.png"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Apk from "../../assets/application-fe0dec7c-59df-49d6-a3c1-a90af742034e.apk"
import stableflow from "../../assets/stableflow.png"
import IMG11 from '../../assets/safehood.png'
import IMG12 from '../../assets/xtreme.png'
const data = [
  {
    id: 11,
    image: IMG11,
    title: 'A geo-social web app where users can post content with media to a live map, manage profiles, and explore the posts of other users. Built with Next.js, TypeScript, Tailwind CSS, and Appwrite.    — Designed by AnjolaDave',
    github: 'https://github.com/Captain-awesome619/safehood',
    demo: 'https://safehood-2ipr.onrender.com/'

  },
  
  {
    id: 8,
    image: IMG8,
    title: 'A downloadable APK for a full-stack Android mobile application that allows users to upload and watch videos. Built using React Native for a smooth and responsive user interface, Appwrite as the backend-as-a-service for seamless data management, and styled with NativeWind for Tailwind-like utility-based styling in React Native.',
    github: 'https://github.com/Captain-awesome619/awesometube-mobile-App',
    demo: Apk
  },
 
  
  {
    id: 5,
    image: IMG5,
    title: 'Explore my blog where I share insights on the tools and technologies I use — built with Hygraph (a powerful headless CMS), Next.js, and Tailwind CSS for a clean, responsive reading experience. Plus, try out the new AI chatbot feature that lets you ask questions and dive deeper into each topic!',
    github: 'https://github.com/Captain-awesome619/blog',
    demo: 'https://blog-mnvj.onrender.com/'

  },
  
  
  
]

 const Portfolio = () => {
  const [state, setstate] = useState('projects')
  const [element,controls] = UseScroll();
const switchstate = (state) => {
  setstate(state)
}
const settings = {
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 10000,
};
    return (
      <motion.section id='portfolio'
      ref={element}
     >
    <h5>My Recent Projects and Certifications(Please check Resume for Certfication links)</h5>
    <div className='segments'>
<h2 onClick={() => switchstate("projects")} className={ state ==="projects" ? "projectactive" : ""}>Projects</h2>

</div>
<motion.div


className='overrr'>
        <div 
className={state === "projects" ? "conn" : "hid"}>
<Slider {...settings}>
          { state === "projects" ?
            data.map(({id, image, title, github, demo}) => {
              return (
                <article key={id} className='portfolio__item'>
<div>
                <div className="portfolio__item-image">
                  <img loading='lazy' src={image} alt={title} className="portimage" />
                </div>
                <h3 className='destitle'>{title}</h3>
</div>
                <div className="portfolio__item-cta">
                <a href={demo} className='btn btn-primary' target='_blank' rel='noreferrer'>Live Demo</a>
                  <a href={github} className='btn' target='_blank' rel='noreferrer'>Github</a>

                </div>
              </article>
              )
            })
           : ""} 
           </Slider>
            </div>
           
            { state == "cert" ? 
              <div className={state === 'cert' ? "conn" : "hid"}>
              <Slider {...settings}>
<img loading='lazy' src={cert1} alt="badge" className='badge'/>
<img loading='lazy' src={cert2} alt="badge" className='badge'/>
<img loading='lazy' src={cert3} alt="badge" className='badge'/>
<img loading='lazy' src={cert4} alt="badge" className='badge'/>
<img loading='lazy' src={cert5} alt="badge" className='badge'/>
<img loading='lazy' src={cert6} alt="badge" className='badge'/>
</Slider>
</div>
 : ""}
    
 
           </motion.div>
            
      </motion.section>
    )

  }









  export default Portfolio