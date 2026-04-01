import React from "react";
import "./App.css";
import Landing from "./Components/section1/landing";
import Page from "./Components/section2/page";

const cricketPlayers = [
  {
    id: 1,
    name: "Jasprit Bumrah",
    type: "Fast Bowler",
    imgUrl: "https://images.icc-cricket.com/images/players/351433_139x139.jpg",
  },
  {
    id: 2,
    name: "Ravindra Jadeja",
    type: "All-rounder",
    imgUrl: "https://images.icc-cricket.com/images/players/234515_139x139.jpg",
  },
  {
    id: 3,
    name: "Virat Kohli",
    type: "Batsman",
    imgUrl: "https://images.icc-cricket.com/images/players/253802_139x139.jpg",
  },
  {
    id: 4,
    name: "Rashid Khan",
    type: "Leg Spinner",
    imgUrl: "https://images.icc-cricket.com/images/players/326234_139x139.jpg",
  },
  {
    id: 5,
    name: "Hardik Pandya",
    type: "All-rounder",
    imgUrl: "https://images.icc-cricket.com/images/players/325945_139x139.jpg",
  },
  {
    id: 6,
    name: "Shaheen Afridi",
    type: "Fast Bowler",
    imgUrl: "https://images.icc-cricket.com/images/players/382193_139x139.jpg",
  },
  {
    id: 7,
    name: "Rohit Sharma",
    type: "Batsman",
    imgUrl: "https://images.icc-cricket.com/images/players/264377_139x139.jpg",
  },
  {
    id: 8,
    name: "Pat Cummins",
    type: "Fast Bowler",
    imgUrl: "https://images.icc-cricket.com/images/players/261629_139x139.jpg",
  },
  {
    id: 9,
    name: "Shakib Al Hasan",
    type: "All-rounder",
    imgUrl: "https://images.icc-cricket.com/images/players/248265_139x139.jpg",
  },
  {
    id: 10,
    name: "Kuldeep Yadav",
    type: "Chinaman Bowler",
    imgUrl: "https://images.icc-cricket.com/images/players/316850_139x139.jpg",
  },
];
const App = () => {
  return (
    <div className="flex flex-col gap-10">
      <Landing />
      <Page cricketPlayers={cricketPlayers} />
    </div>
  );
};

export default App;
