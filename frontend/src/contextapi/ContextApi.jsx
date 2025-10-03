import { createContext } from "react";

import React from 'react'

export const contextData=createContext()
const ContextApi = ({children}) => {
    const SERVER_URL="http://localhost:5000";
    const value={
        SERVER_URL
    }
  return (
      <contextData.Provider value={value}>
        {children}
      </contextData.Provider>
  )
}

export default ContextApi