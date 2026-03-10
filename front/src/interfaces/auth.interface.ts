import { userSessionInterface } from "./userSession.interface"

export interface AuthContextProps {
    dataUser: userSessionInterface | null
    setDataUser: (dataUser: userSessionInterface | null) => void
    logout: () => void
}

