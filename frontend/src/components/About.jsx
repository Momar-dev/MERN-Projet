import React from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineArrowNarrowRight } from 'react-icons/hi'
const About = () => {
  return (
    <section className='about' id='about'>
      <div className="container">
      <div className="banner">
        <div className="top"><h1 className="heading">A Propos</h1>
        <p>Le seul truc dont on est sérieux, c'est la nourriture</p>
        </div>
        <p className="mid">
            Chez Momar Food, nous croyons que la nourriture est bien plus qu'un simple besoin. C'est une aventure, une découverte, un voyage à travers les saveurs du monde. Notre mission est de vous offrir une expérience culinaire inoubliable, en combinant des ingrédients frais et de qualité avec des recettes authentiques et innovantes.
        </p>
        <Link to={"/"}>
        Découvrir Menu {" "}
        <span><HiOutlineArrowNarrowRight />
        </span></Link>
      </div>
      <div className="banner">
        <img src="/about.png" alt="" />
      </div>
      </div>
    </section>
  )
}

export default About
