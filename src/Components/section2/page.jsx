import React from "react";
import Bar from "./bar";
import Footer from "./footer";
const page = (props) => {
  return (
    <div>
      <Bar cricketPlayers={props.cricketPlayers} />
      <Footer />
    </div>
  );
};

export default page;
