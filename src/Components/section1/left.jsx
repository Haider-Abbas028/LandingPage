import React from "react";
import { Star, Calendar } from "lucide-react";

const left = () => {
  return (
    <div className="flex flex-col justify-around h-full w-[50%] bg-gray-800 py-2 px-4 rounded-2xl">
      <div>
        <span
          className="flex items-center gap-2 text-sm font-medium text-yellow-800  bg-yellow-300
        py-1 px-2 rounded-full w-max"
        >
          <Star size={14} color="yellow" fill="yellow" /> Limited time offer
        </span>
      </div>
      <div>
        <h3 className="text-4xl font-bold">
          Ready to <br />
          Transform <br />{" "}
          <span className="text-yellow-300">Your Business? </span>
        </h3>
        <p className="mt-4">
          Join Thousands of comapnies already using ourcutting- edge technology
          to scale faster, work smater and innoate boldly.
        </p>
      </div>
      <div className="flex gap-10 items-center">
        <button className="font-semibold bg-yellow-300 py-2 px-4 rounded-full">
          Start Free Trail
        </button>
        <div>
          <button className="flex  gap-2 items-center justify-center font-semibold border-2 border-yellow-300 py-2 px-4 rounded-full">
            Schedule Demo <Calendar size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default left;
