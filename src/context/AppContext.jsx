import { createContext } from "react";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";

export const AppContext = createContext()
export const AppContextProvider = (props) => {
    const location = useLocation()
    const [navLinks, setnavLinks] = useState(false)
    console.log(navLinks);
    useEffect(() => {
        if (location.pathname == "/projets" || location.pathname == "/agence") {
            setnavLinks(true)
        } else {
            setnavLinks(false)
        }
    }, [location])


    const value = {
        location, navLinks
    }
    return (
        <AppContext.Provider value={value} >
            {props.children}
        </AppContext.Provider>
    )
}