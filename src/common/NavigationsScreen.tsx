import { BsChevronDown, BsPerson } from "react-icons/bs";
import { GoHome } from "react-icons/go";
import { MdAddToPhotos, MdOutlineAnalytics } from "react-icons/md";
import { TbApps } from "react-icons/tb";
import React from "react"
import { NavLink } from "react-router-dom";
import { RxDividerVertical } from "react-icons/rx";
import type { iPropsNav } from "../interfaces";



export const Navigations: React.FC<iPropsNav> = ({ state, dispatch }) => {


  const mainNav = [
    {
      id: 1,
      title: "Home",
      icon: <GoHome />,
      path: "/",
    },
    {
      id: 2,
      title: "Analytics",
      icon: <MdOutlineAnalytics />,
      path: "/analytics",
    },
    {
      id: 3,
      title: "Revenue",
      icon: <MdAddToPhotos />,
      path: "/revenue",
    },
    {
      id: 4,
      title: "CRM",
      icon: <BsPerson />,
      path: "/crm",
    },
    // {
    //   id: 5,
    //   title: "Apps",
    //   icon: <TbApps />,
    //   path: "/revenue",
    // },
  ];

  return (
    <main className="flex gap-2">
      {mainNav?.map(
        (el: {
          title: string;
          id: number;
          icon: React.ReactNode;
          path: string;
        }) => (
          <NavLink
            to={el?.path.toLowerCase()}
            className={({ isActive }) =>
              isActive
                ? "text-white bg-black rounded-full px-4 py-2 flex font-medium cursor-pointer items-center justify-center gap-1 transition-all duration-300 "
                : "text-gray-500 flex font-medium cursor-pointer items-center justify-center gap-1 px-4 py-2 hover:bg-gray-200 rounded-full transition-all duration-300"
            }
            key={el?.id*Math.random()}
            onClick={() => {
              dispatch({ type: "TOGGLE_APP", payload: false });
              dispatch({ type: "TOGGLE", payload: false });
            }}
          >
            <div>{el?.icon}</div>

            <div className="flex items-center">{el?.title}</div>
          </NavLink>
        )
      )}
      <div
        className={`${
          state?.isToggleApp
            ? "text-white bg-black rounded-full px-4 py-2 flex font-medium cursor-pointer items-center justify-center gap-1 transition-all duration-300 "
            : "text-gray-500 flex font-medium cursor-pointer items-center justify-center gap-1 px-4 py-2 hover:bg-gray-200 rounded-full transition-all duration-300"
        } `}
        onClick={() => {
          dispatch({ type: "TOGGLE_APP", payload: !state?.isToggleApp });
          // dispatch({ type: "TOGGLE", payload: !state?.isToggle });
        }}
      >
        <div>
          <TbApps />
        </div>{" "}
        <div>Apps</div>
        {state?.isToggleApp && (
          <span className="flex items-center ml-2 gap-2">
            <RxDividerVertical /> Link in Bio <BsChevronDown />
          </span>
        )}
      </div>
    </main>
  );
}; 