import { Amplify, Auth } from 'aws-amplify';
import { AwsConfigAuth } from 'utils/config/auth';
import { useCookies } from 'react-cookie';
// import messageAlert from 'miscs/MessageAlert';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { getJwt } from 'utils/request';
import axios from 'axios';
// import { Hub, Logger } from 'aws-amplify';
// const logger = new Logger('My-Logger');

Amplify.configure({ Auth: AwsConfigAuth });
const authContext = createContext({});

export const useAuth = () => {
   return useContext(authContext);
};

export const useLoad = () => {
   return useContext(authContext);
};

export const ProvideAuth = ({ children }) => {
   const [, setCookie, removeCookie] = useCookies(['jwt', 'webid', 'cUrl']);
   const [isAuthenticated, setIsAuthenticated] = useState(false);
   const [user, setUser] = useState(null);
   const [isLoading, setIsLoading] = useState(true);

   useEffect(() => {
      if (isAuthenticated) {
         setCookie('cUrl', process.env.REACT_APP_URL_CONTENT?.replace(`https://`, ''), {
            path: '/',
            expires: setDate(365),
            domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
            sameSite: 'Lax',
         });
      }
   }, [isAuthenticated, isLoading]);

   const fetchMe = () => {
      axios
         .get(window.urls.auth + 'user/me', { headers: { Authorization: `Bearer ${getJwt()}` } })
         .then((resMe) => {
            // if(resMe?.data?.data.type === "SUPER"){
            //     messageAlert('Нэвтрэх боломжгүй хэрэглэгч байна!', 'error')
            //     signOut()
            // }
            setUser(resMe?.data?.data ?? null);
         })
         .finally(() => setIsLoading(false));
   };

   const AfterSign = (res) => {
      setIsAuthenticated(true);
      setCookie('jwt', res.signInUserSession.accessToken.jwtToken, {
         path: '/',
         expires: setDate(365),
         domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN,
         sameSite: 'Lax',
      });
      fetchMe();
   };

   const initialFunc = () => {
      removeCookie('cUrl', { path: '/', domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite: 'Lax' });
      removeCookie('jwt', { path: '/', domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite: 'Lax' });
      removeCookie('webid', { path: '/', domain: process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite: 'Lax' });

      setIsAuthenticated(false);
      setUser(null);
      setIsLoading(false);
   };

   const signOut = async () => {
      setIsLoading(true);
      try {
         await Auth.signOut({ global: true });
         initialFunc();
         return { success: true, message: '' };
      } catch (error) {
         return { success: false, message: 'LOGOUT FAIL' };
      } finally {
         setIsLoading(false);
         initialFunc();
      }
   };

   useEffect(() => {
      setIsLoading(true);
      Auth.currentAuthenticatedUser()
         .then((res) => {
            AfterSign(res);
         })
         .catch(() => {
            signOut();
         });
   }, []);

   const signIn = async (username, password) => {
      try {
         const user = await Auth.signIn(username, password);
         AfterSign(user);
         return { success: true, user: user };
      } catch (error) {
         const confirm = JSON.parse(JSON.stringify(error))?.code;
         if (confirm === 'UserNotConfirmedException') {
            return { success: false, message: 'Баталгаажуулалт хийгдээгүй хэрэглэгч байна', type: confirm };
         } else if (confirm === 'NotAuthorizedException') {
            return { success: false, message: 'Нэвтрэх нэр эсвэл нууц үг буруу байна' };
         } else {
            return { success: false, message: error.message };
         }
      }
   };

   const completeNewPassword = async (username, oldPassword, newPassword) => {
      try {
         const user = await Auth.signIn(username, oldPassword);
         if (user.challengeName === 'NEW_PASSWORD_REQUIRED') {
            const res = await Auth.completeNewPassword(user, newPassword);
            if (res.challengeName === undefined) {
               return { success: true, message: '' };
            } else {
               return {
                  success: false,
                  message: res.challengeName,
               };
            }
         }
      } catch (error) {
         return {
            success: false,
            message: error.message,
         };
      }
   };

   return (
      <authContext.Provider
         value={{
            isLoading,
            isAuthenticated,
            signIn,
            signOut,
            completeNewPassword,
            user,
         }}
      >
         {children}
      </authContext.Provider>
   );
};

export const setDate = () => {
   var d = new Date();
   d.setTime(d.getTime() + 365 * 24 * 60 * 60 * 1000); // 365 day one year
   return d;
};
