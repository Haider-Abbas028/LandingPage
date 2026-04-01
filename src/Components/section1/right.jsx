import React from "react";
import { Zap, Lock, Headset, ThumbsUp, CircleCheck } from "lucide-react";
const right = () => {
  return (
    <div className="flex flex-col justify-around h-full w-[50%] gap-2 py-2 px-4 rounded-full">
      <div className="flex items-center flex-col gap-5 justify-center">
        <div className="flex items-center gap-6 text-sm font-medium justify-start px-6 py-2 bg-gray-700 rounded-2xl w-[80%] ">
          <div>
            <Zap color="yellow" />
          </div>
          <div>
            <h3>Lightning Fast Setup</h3>
            <p className="capatalize">Get Started in under five minutes</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm font-medium justify-start px-6 py-2 bg-gray-700 rounded-2xl w-[80%] ">
          <div>
            <Lock color="yellow" />
          </div>
          <div>
            <h3>Secure & Reliable</h3>
            <p className="capitalize">Your data is always safe with us</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm font-medium justify-start px-6 py-2 bg-gray-700 rounded-2xl w-[80%] ">
          <div>
            <ThumbsUp color="yellow" />
          </div>
          <div>
            <h3>Trusted by Thousands</h3>
            <p className="capitalize">Join our community of satisfied users</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm font-medium justify-start px-6 py-2 bg-gray-700 rounded-2xl w-[80%] ">
          <div>
            <Headset color="yellow" />
          </div>
          <div>
            <h3>24/7 Support</h3>
            <p className="capitalize">Our team is always here to help you</p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 text-sm font-medium justify-center px-6 py-2 bg-gray-700 rounded-2xl w-[83%] ml-10 ">
        <span className=" flex gap-4 items-center">
          <CircleCheck fill="green" />
          <p>No credit Card required</p>
        </span>
        <span className=" flex gap-2 items-center">
          <CircleCheck fill="green" />
          <p>Cancel anytime</p>
        </span>
        <span className=" flex gap-2 items-center">
          <CircleCheck fill="green" />
          <p>14-day money-back guarantee</p>
        </span>
      </div>
    </div>
  );
};

export default right;
