import React from "react";
import PropTypes from "prop-types";

export default function Navbar(props) {
  return (
    <nav
      className={`flex items-center justify-between px-6 py-4 shadow-md ${props.mode === "dark" ? "bg-slate-900 text-white" : "bg-white text-slate-900"}`}
    >
      <div className="flex items-center">
        <a className="text-2xl font-bold tracking-tight" href="#">
          {props.title}
        </a>
        <ul className="flex ml-8 space-x-6">
          <li>
            <a href="#" className="hover:text-blue-500 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-blue-500 transition-colors">
              About
            </a>
          </li>
        </ul>
      </div>

      <div
        className={`flex items-center space-x-2 ${props.mode === "dark" ? "text-white" : "text-slate-900"}`}
      >
        <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
          <input
            type="checkbox"
            name="toggle"
            id="toggle"
            className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
            checked={props.mode === "dark"}
            onChange={props.toggleMode}
            style={{
              right: props.mode === "dark" ? "0" : "auto",
              left: props.mode === "dark" ? "auto" : "0",
              borderColor: props.mode === "dark" ? "#3b82f6" : "#d1d5db",
            }}
          />
          <label
            htmlFor="toggle"
            className={`toggle-label block overflow-hidden h-6 rounded-full cursor-pointer ${props.mode === "dark" ? "bg-blue-600" : "bg-gray-300"}`}
          ></label>
        </div>
        <label htmlFor="toggle" className="text-sm font-medium">
          {props.mode === "dark" ? "Dark Mode" : "Light Mode"}
        </label>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  mode: PropTypes.string.isRequired,
  toggleMode: PropTypes.func.isRequired,
};

Navbar.defaultProps = {
  title: "Set Title Here",
};
