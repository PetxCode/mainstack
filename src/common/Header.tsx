import React from "react"
import { MenuSide } from "./MenuSide";
import { Navigations } from "./NavigationsScreen";
import { useGlobalContext } from "../global/GlobalState";

import { MdOutlineSwitchAccount } from "react-icons/md";
import { CiSettings } from "react-icons/ci";
import { BiStore } from "react-icons/bi";
import { VscReferences } from "react-icons/vsc";
import { RiApps2AiLine } from "react-icons/ri";
import { PiBug } from "react-icons/pi";
import { LuLogOut } from "react-icons/lu";

import prod1 from "../assets/prod1.png";
import prod2 from "../assets/prod2.png";
import prod3 from "../assets/prod3.png";
import prod4 from "../assets/prod4.png";
import { BsChevronDown } from "react-icons/bs";
import { useGetData } from "../hooks/useHooks";
import logo from "../assets/mainstack-logo.png";
import { Link } from "react-router-dom";
import type { iProps } from "../interfaces";


const Header: React.FC = () => {
const { state, dispatch } = useGlobalContext();

  const { isLoading, userData } = useGetData();
  const user = userData?.data;

    return (
      <main className="mx-2 relative">
        <div className="h-[70px] bg-white w-full my-2 rounded-full flex items-center justify-between shadow-md px-4">
          <Link to="/">
            <img src={logo} className="h-10 w-auto" />
          </Link>

          <Navigations state={state} dispatch={dispatch} />

          <MenuSide user={user} isLoading={isLoading} />
        </div>

        {state?.isToggle && (
          <ToggleMenuComponent user={user} isLoading={isLoading} />
        )}
        {state?.isToggleApp && <ToggleMenuAppComponent />}
      </main>
    );
}


export default Header


export const ToggleMenuAppComponent:React.FC = () => {
    const { dispatch } = useGlobalContext();
 const mainNav = [
   {
     id: 1,
     title: "Link in Bio",
     icon: prod4,
     path: "/",
     description: "Manage your Link in Bio",icon2: <BsChevronDown />,
   },
   {
     id: 2,
     title: "Store",
     icon: prod1,
     path: "/analytics",
     description: "Manage your Store Activities",icon2: <BsChevronDown />,
   },
   {
     id: 3,
     title: "Media Kit",
     icon: prod2,
     description: "Manage your Media Kit",
     path: "/revenue",icon2: <BsChevronDown />,
   },
   {
     id: 4,
     title: "Invoicing",
     icon: prod3,
     description: "Manage your Invoicies",
     path: "/crm",icon2: <BsChevronDown />,
   },
   {
     id: 5,
     title: "Bookings",
     icon: prod2,
     icon2: <BsChevronDown />,
     path: "/apps",
     description: "Manage your Bookings",
   },
 ];

  return (
    <div className="absolute right-1/4 min-h-[300px] w-[300px] rounded-2xl border-gray-200 shadow-md mt-2 top-[70px] z-[1000000000] pt-3 bg-white">
      <div className="">
        {mainNav.map((item) => (
          <div
            className="group flex items-center gap-4 my-3 mx-2 py-3 px-3 transition-all duration-300 cursor-pointer hover:border hover:border-gray-200 border-gray-200 rounded-lg"
            key={item?.id}
            onClick={() => {
              dispatch({ type: "TOGGLE_APP", payload: false });
              // dispatch({ type: "OPEN", payload: true });
            }}
          >
            <div className="text-gray-500 border border-gray-100 flex items-center justify-center w-[40px] h-[40px] rounded-xl ">
              <img src={item?.icon} className={`h-5`} />
             
            </div>
            <div>
              <div className="font-semibold">{item?.title}</div>
              <div className="text-[12px] text-gray-500 ">
                {item?.description}
              </div>
            </div>

            <div className="ml-auto rotate-270 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{item?.icon2}</div>
          </div>
        ))}
      </div>
    </div>
  );}



export const ToggleMenuComponent: React.FC<iProps> = ({user, isLoading}) => {
  const mainNavII = [
    {
      id: 1,
      title: "Settings",
      icon: <CiSettings />,
      path: "/",
    },
    {
      id: 2,
      title: "Purchase History",
      icon: <BiStore />,
      path: "/analytics",
    },
    {
      id: 3,
      title: "Refer and Earn",
      icon: <VscReferences />,
      path: "/revenue",
    },
    {
      id: 4,
      title: "Integrations",
      icon: <RiApps2AiLine />,
      path: "/crm",
    },
    {
      id: 5,
      title: "Report Bug",
      icon: <PiBug />,
      path: "/apps",
    },
    {
      id: 6,
      title: "Switch Account",
      icon: <MdOutlineSwitchAccount />,
      path: "/apps",
    },
    {
      id: 7,
      title: "Sign Out",
      icon: <LuLogOut />,
      path: "/apps",
    },
  ];
 
const { dispatch } = useGlobalContext();

  return (
    <div className="absolute right-5 min-h-[300px] w-[300px] rounded-2xl border-gray-200 shadow-md mt-2 top-[70px] z-50 pt-3 bg-white">
      <div className="flex gap-2 items-center px-5 mt-3">
        <div
          className={`rounded-full text-white text-[16px]  flex justify-center items-center h-[42px] w-[42px] font-medium ${!isLoading ? "bg-gradient-to-tl from-[#131316] to-[#5C6670]" : "bg-gray-400 animate-pulse"}`}
        >
          {user?.first_name?.charAt(0)}{user?.last_name?.charAt(0)}
        </div>
        <div>
          <p className="font-medium">
            {!isLoading ? `${user?.first_name} ${user?.last_name}` : "Loading"}
          </p>
          <p className="text-[12px] text-gray-500">{user?.email}</p>
        </div>
      </div>
      <div className="mt-6">
        {mainNavII.map((item) => (
          <div
            className="flex items-center gap-4 my-2 py-3 px-5 transition-all duration-300 cursor-pointer hover:bg-[#EFF1F6]"
            key={item?.id * Math.random()}

            onClick={() => {
              dispatch({ type: "TOGGLE", payload: false });
            }}
          >
            <div className="text-gray-500">{item?.icon}</div>
            <div className="font-semibold">{item?.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
