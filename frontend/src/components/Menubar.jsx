import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiHome6Line } from "react-icons/ri";
import { AiOutlineLike } from "react-icons/ai";
import { RiHistoryLine } from "react-icons/ri";
import { SlCamrecorder } from "react-icons/sl";
import { BsFolder } from "react-icons/bs";
import { LuUserRoundCheck } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import { useToggleStore } from "../store/useToggleStore";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";


const Menubar = () => {
  // const [isHovered, setIsHovered] = useState(false);
  const { toggleHandler, toggle } = useToggleStore();
  const navigate = useNavigate();

  const options = [
    { icon: <RiHome6Line size={28}/>, label: "Home", route: "/" },
    { icon: <AiOutlineLike size={28}/>, label: "Liked Videos", route: "/liked-videos" },
    { icon: <RiHistoryLine size={28}/>, label: "History", route: "/watch-history" },
    { icon: <SlCamrecorder size={25}/>, label: "My Content", route: "/channel-content" },
    { icon: <BsFolder size={26}/>, label: "Collections", route: "/" },
    { icon: <FaXTwitter size={26}/>, label: "Tweets", route: "/register" },
    { icon: <LuUserRoundCheck size={27}/>, label: "Subscribers", route: "/" }
  ]


  return (
    <div className="relative">
      <menu 
      className={`h-[calc(100%-4rem)] fixed top-16 left-0 origin-left pr-1 rounded shadow-lg shadow-cyan-900 z-10 duration-300 ${toggle ? "w-60" : "w-24"}`}>
        <div
          onClick={toggleHandler}
          className="absolute right-0 text-cyan-400 rounded-full p-2 cursor-pointer size-7 text-xl"
        >
          {toggle ? <CircleChevronLeft className="h-8 w-8 stroke-1" /> : <CircleChevronRight className="h-8 w-8 stroke-1" />}
        </div>
        <ul className="h-96 flex flex-col justify-evenly pl-4 space-y-2 mt-3">
          {
            options.map((item, index) => (
              <li key={index}
              onClick={() => navigate(item.route)}
              className="flex items-center gap-4 p-2 hover:bg-base-300 rounded cursor-pointer duration-300"
              >
                {
                  item.icon
                }
                <span className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
                  toggle ? "opacity-100 w-32" : "opacity-0 w-0"
                }`}>
                  { item.label }
                </span>
              </li>
            ))
          }
        </ul>
      </menu>
    </div>
  );
};

export default Menubar;

//by default open rhega
// when hover then goes inside -> set hook as true/false when hover, hover again comes outside.
// on watching videopage -> maybe use redux, set the menubar bydefault as false,
