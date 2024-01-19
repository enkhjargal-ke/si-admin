import { useEffect } from 'react';
import { Auth } from 'aws-amplify';
import useIninitalHook from './useIninitalHook';

export const useCheck = () => {
   const { signOut, AfterSign } = useIninitalHook();
   const checkAuth = () => {
      Auth.currentAuthenticatedUser()
         .then((res) => {
            AfterSign(res);
            return { success: true };
         })
         .catch(() => {
            signOut();
            return { success: true };
         });
   };

   return { checkAuth };
};

const InitialWrapper = ({ children }) => {
   const { checkAuth } = useCheck();

   useEffect(() => {
      checkAuth();
   }, []);

   return children;
};

export default InitialWrapper;
