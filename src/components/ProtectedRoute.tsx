import type {PropsWithChildren} from 'react';
import { useUserContext } from '../hooks/useUserContext';
import { Navigate } from 'react-router';

export const ProtectedRoute = ({children}: PropsWithChildren) => {
    const {isUser} = useUserContext();
    if(isUser){
       return children 
    }else{
        return <Navigate to={"/"} />
    }
}

export default ProtectedRoute
