import React from 'react'
import './header.css'
import CV from '../../assets/RESUME.pdf'
import Toggle from '../Toggle/Toggle'
const CTA = () => {
  return (
    <div className='toptog'>
 
    <div className='cta'>

        <a href='https://docs.google.com/document/d/1Fp8lKmoMvQ47gT4fPzeNUQVzCDQE_oJRMur1ms-RcZ0/edit?usp=drivesdk' target='_blank' className='btn' id='btn-light'>My Resume</a>
        <a href="mailto:oyeniyan2000@gmail.com" className='btn btn-primary' id='btn-light'>Contact Me</a>

    </div>
    </div>
  )
}

 export default CTA