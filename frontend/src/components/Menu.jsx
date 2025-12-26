import React from 'react'
import {data} from '../restApi.json'
const Menu = () => {
  return (
    <section className='menu' id='menu'>
        <div className="container">
        <div className="heading_section">
        <h1 className="heading">Plats populaires</h1>
        <p>Les plats sénégalais les plus appréciés du restaurant de la capitale</p>
      </div>
      <div className="dishes_container">
        {
            data[0].dishes.map((element) =>{
                return(
                    <div className="card" key={element.id}>
                        <img src={element.image} alt={element.title}/>
                        <h3>{element.title}</h3>
                        <button>{element.category}</button>
                    </div>
                );
             })}
      </div>
      </div>
    </section>
  )
}

export default Menu
