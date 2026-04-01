import React from "react";
import { Zap } from "lucide-react";
const bar = (props) => {
  return (
    <div className="flex overflow-x-auto gap-4 py-4 px-6 scroll-bar-hide">
      {props.cricketPlayers.map((player, idx) => (
        <div key={idx}>
          <div className="flex items-center  gap-6 text-sm font-medium justify-start px-6 py-2 bg-gray-700  border-2 border-gray-600 rounded-2xl w-max text-white">
            <div className=" ">
              <img
                src={player.imgUrl}
                className="rounded-full object-cover h-10 w-10"
                alt={player.name}
              />
            </div>
            <div>
              <h3>{player.name}</h3>
              <p className="capitalize">{player.type}.</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default bar;
