import { Amplify, Auth } from 'aws-amplify';
import { AwsConfigAuth } from 'config/auth';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { queryClient } from "index"
import { useQuery } from '@tanstack/react-query';
import request from 'miscs/request';

Amplify.configure({ Auth: AwsConfigAuth });
const authContext = createContext({});

export const useAuth = () => {
    return useContext(authContext);
};

export const useLoad = () => {
    return useContext(authContext);
};

export const ProvideAuth = ({ children }) => {
    const [ isAuthenticated, setIsAuthenticated ] = useState(false);
    const { data, isSuccess, isRefetching } = useQuery({ queryKey:['userme'], queryFn: () => request({ mainUrl:window.urls.auth, url:`user/me` }), enabled:isAuthenticated })
    const [ user, setUser ] = React.useState(null)
    const [ isLoading, setIsLoading ] = useState(true)
    const [ accessToken, setAccessToken ] = useState(null)

    useEffect(() => {
        // const { signInUserSession: session } = await Auth.currentAuthenticatedUser()
        // const token = { headers: { Authorization: `Bearer ${session.accessToken.jwtToken}`, } }
        Auth.currentAuthenticatedUser()
        .then((res) => {
            setAccessToken(res.signInUserSession.accessToken.jwtToken)
            setIsAuthenticated(true);
            setUser(data)
        }).catch(() => {
            console.log("")
        }).finally(() => {  
            setIsLoading(false)
        })
    }, [isSuccess, isRefetching]);

    const signIn = async (username, password) => {
        try {
            const user = await Auth.signIn(username, password);
            setIsAuthenticated(true);
            await queryClient.refetchQueries({ queryKey: ['userme'] })
            return { success: true, user: user };
        } catch (error) {
            const confirm = JSON.parse(JSON.stringify(error))?.code
            if(confirm === "UserNotConfirmedException"){
                return { success: false, message: "Баталгаажуулалт хийгдээгүй хэрэглэгч байна", type:confirm}
            }else if (confirm === "NotAuthorizedException"){
                return {success: false, message: "Нэвтрэх нэр эсвэл нууц үг буруу байна", };
            }else{
                return {success: false, message: error.message};
            }
        }
    };

    const signOut = async () => {
        try {
            await Auth.signOut();
            setIsAuthenticated(false);
            return { success: true, message: '' };
        } catch (error) {
            return {
                success: false,
                message: 'LOGOUT FAIL',
            };
        }
    };

    const completeNewPassword = async (username, oldPassword, newPassword) => {
        try {
            const user = await Auth.signIn(username, oldPassword);
            if (user.challengeName === 'NEW_PASSWORD_REQUIRED') {
                const res = await Auth.completeNewPassword(
                    user,
                    newPassword
                )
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
    }

    return <authContext.Provider
        value={{
            isLoading,
            isAuthenticated,
            signIn,
            signOut,
            completeNewPassword,
            user,
            accessToken
        }}>
        {children}
    </authContext.Provider>;
};
