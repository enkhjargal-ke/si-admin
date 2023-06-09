import { Amplify, Auth } from 'aws-amplify';
import { AwsConfigAuth } from 'config/auth';
import React, { createContext, useContext, useEffect, useState } from 'react';

Amplify.configure({ Auth: AwsConfigAuth });
const authContext = createContext({});

export const useAuth = () => {
    return useContext(authContext);
};

export const ProvideAuth = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = React.useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        Auth.currentAuthenticatedUser()
            .then((res) => {
                setUser(res)
                setIsAuthenticated(true);
            }).catch(() => {
                console.log("")
            }).finally(() => {
                setIsLoading(false)
            })
    }, []);

    const signIn = async (username, password) => {
        try {
            const user = await Auth.signIn(username, password);
            setUser(user)
            setIsAuthenticated(true);
            return { success: true, user: user };
        } catch (error) {
            return {
                success: false,
                message: error.message,
            };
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

    const signUp = async (username, password) => {
        // try {
        //     const { user } = await Auth.signUp({
        //         username,
        //         password,
        //         // autoSignIn: {
        //         //     // optional - enables auto sign in after user is confirmed
        //         //     enabled: true,
        //         // },
        //     });
        // } catch (error) {
        //     console.log('error signing up:', error);
        // }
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
            signUp,
            completeNewPassword,
            user,
            
        }}>
        {children}
    </authContext.Provider>;
};
