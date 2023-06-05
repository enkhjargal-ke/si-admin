import PropTypes from 'prop-types';
import React from 'react';

export const getAuthContext = React.createContext();

export const AuthContextProvider = (props) => {
    React.useEffect(() => {
    }, []);
    return (
        <getAuthContext.Provider value={{

        }}>
            {props.children}
        </getAuthContext.Provider>
    );
};

AuthContextProvider.propTypes = {
    children: PropTypes.any,
};
