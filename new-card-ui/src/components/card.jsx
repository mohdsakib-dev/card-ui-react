import React from 'react'
import {Pen} from 'lucide-react'

const Card = (props) => {

  return (
    <div className='parent'>
        <div className="card">
            <div className="card-icon">
                <h2>{props.icon}</h2>
                <Pen />
            </div>
            <h1 className='username'>{props.name}</h1>
            <p className='description'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellat </p>
            <button className='learn'>Learn More</button>
        </div>
    </div>
  )
}
export default Card