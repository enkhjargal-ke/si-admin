import { useEffect } from 'react';
import { Auth } from 'aws-amplify';
import useIninitalHook from './useIninitalHook';

const InitialWrapper = ({ children }) => {
   const { signOut, AfterSign } = useIninitalHook();
   useEffect(() => {
      Auth.currentAuthenticatedUser()
         .then((res) => {
            AfterSign(res);
         })
         .catch(() => {
            signOut();
         });
   }, []);
   return children;
};

export default InitialWrapper;
