import React from "react";

const Card = ({ name, img, cuisines, rating }) => {
  return (
    <>
      <div className="max-w-xs bg-white rounded-xl shadow-md overflow-hidden flex flex-col items-center ">
        <img
          className="w-[20vw] h-[20vw] object-cover rounded-full mb-4"
          src={img}
          alt={name}
        />
        <h2 className="text-lg font-semibold mb-1">Name: {name}</h2>
        <h3 className="text-gray-600 mb-1">
          {/* 
            We use cuisines && cuisines.join(", ") to safely join and display the list of cuisines as a comma-separated string.
            The 'cuisines &&' part checks if the cuisines prop exists (is not null or undefined) to avoid errors when calling join.
          */}
          Cuisine: {cuisines && cuisines.join(", ")}
        </h3>
        <h4 className="text-yellow-600 font-medium">
          Rating: {rating} stars
        </h4>
      </div>
    </>
  );
};

export default Card;
