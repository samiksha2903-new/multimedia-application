import React from "react";
import { useNavigate } from "react-router-dom";
import { RiHome6Line } from "react-icons/ri";
import { AiOutlineLike } from "react-icons/ai";
import { RiHistoryLine } from "react-icons/ri";
import { SlCamrecorder } from "react-icons/sl";
import { BsFolder } from "react-icons/bs";
import { LuUserRoundCheck } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";


const Menubar = () => {
  const navigate = useNavigate();

  const toggle = true

  const options = [
    { icon: <RiHome6Line size={28}/>, label: "Home", route: "/" },
    { icon: <AiOutlineLike size={28}/>, label: "Liked Videos", route: "/" },
    { icon: <RiHistoryLine size={28}/>, label: "History", route: "/" },
    { icon: <SlCamrecorder size={25}/>, label: "My Content", route: "/" },
    { icon: <BsFolder size={26}/>, label: "Collections", route: "/" },
    { icon: <FaXTwitter size={26}/>, label: "Tweets", route: "/register" },
    { icon: <LuUserRoundCheck size={27}/>, label: "Subscribers", route: "/" }
  ]


  return (
    <div>
      <menu className={`min-h-screen origin-left rounded shadow-xs shadow-cyan-700 ${toggle ? "w-60" : "w-24"}`}>
        <ul className="h-96 flex flex-column justify-content-evenly px-4 [&>li]:rounded-md [&>li]:p-2 [&>li]:flex [&>li]:items-center [&>li]:gap-5 [&>li]:hover:bg-zinc-800 cursor-pointer">
          {
            options.map((item, index) => (
              <li key={index}
              onClick={() => navigate(item.route)}
              >
                {
                  item.icon
                }
                <span className={!toggle ? "hidden" : ""}>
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
