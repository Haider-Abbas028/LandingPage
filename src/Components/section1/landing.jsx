import Left from "./left";
import Right from "./right";
const landing = () => {
  return (
    <div className="w-[85%] h-[70vh] bg-gray-500 m-auto mt-10 flex items-center justify-between p-10 text-white rounded-3xl shadow-2xl ">
      <Left />
      <Right />
    </div>
  );
};

export default landing;
