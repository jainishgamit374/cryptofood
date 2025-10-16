import React from 'react'
import Card from './Card'

const Hero = () => {

  
  const restaurants = [
    {
      name: "Burger King",
      img: "https://img.freepik.com/free-vector/hand-drawn-burger-illustration_23-2151165801.jpg?semt=ais_hybrid&w=740&q=80",
      cuisines: ["Burgers", "American", "Fast Food"],
      rating: "4.2"
    },
    {
      name: "Pizza Palace",
      img: "https://img.freepik.com/free-vector/hand-drawn-burger-illustration_23-2151165801.jpg?semt=ais_hybrid&w=740&q=80",
      cuisines: ["Pizza", "Italian", "Beverages"],
      rating: "4.5"
    },
    {
      name: "Tandoori Tadka",
      img: "https://img.freepik.com/free-vector/hand-drawn-burger-illustration_23-2151165801.jpg?semt=ais_hybrid&w=740&q=80",
      cuisines: ["North Indian", "Tandoori", "Curry"],
      rating: "4.3"
    },
    {
      name: "Sushi World",
      img: "https://img.freepik.com/free-vector/hand-drawn-burger-illustration_23-2151165801.jpg?semt=ais_hybrid&w=740&q=80",
      cuisines: ["Japanese", "Seafood", "Asian"],
      rating: "4.7"
    },
    // {
    //   name: "Vegan Delight",
    //   img: "https://img.freepik.com/free-vector/hand-drawn-burger-illustration_23-2151165801.jpg?semt=ais_hybrid&w=740&q=80",
    //   cuisines: ["Healthy", "Vegan", "Organic"],
    //   rating: "4.4"
    // },
    // {
    //   name: "Biryani Express",
    //   img: "https://img.freepik.com/free-vector/hand-drawn-burger-illustration_23-2151165801.jpg?semt=ais_hybrid&w=740&q=80",
    //   cuisines: ["Hyderabadi", "Indian", "Rice Dishes"],
    //   rating: "4.1"
    // }
  ];


  return (
    <>
       <div className="w-full h-[85vh]  flex items-center justify-center gap-[2vw] flex-wrap ">
          {restaurants.map((item, i) => 
             <Card
               key={i}
               name={item.name}
               img={item.img}
               cuisines={item.cuisines}
               rating={item.rating}
             />
          )}
       </div>
    </>
  )
}

export default Hero
