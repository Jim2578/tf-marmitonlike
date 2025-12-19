import { createContext, useState, type PropsWithChildren } from "react"

export type User = {

    verifyUser: (firstName: string, lastName: string) => void;
    isUser: boolean
}

export type UserProviderProps =  PropsWithChildren & {}

export const UserContext = createContext<User | undefined>(undefined)

export const UserProvider = ({children}: UserProviderProps) => {
    const [isUser, setIsAdmin] = useState(false)

    const verifyUser = (firstName: string, lastName: string) => {
        if(firstName === "Lucas" && lastName === "thegod"){
            setIsAdmin(true)
        } else {
            setIsAdmin(false)
        }
    }

    return(
        <UserContext.Provider value={{isUser, verifyUser}}>
            {children}
        </UserContext.Provider>
    )
}