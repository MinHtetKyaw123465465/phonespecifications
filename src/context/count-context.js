import React, { createContext, useRef } from "react";

export const CountContext = createContext();

export const CountContextProvider = ({ children }) => {
  const count = useRef(0);

  const increaseCount = () => {
    if (count.current >= 5) {
      count.current = 0;
    } else {
      count.current++;
    }
  };

  return (
    <CountContext.Provider value={{ count, increaseCount }}>
      {children}
    </CountContext.Provider>
  );
};
