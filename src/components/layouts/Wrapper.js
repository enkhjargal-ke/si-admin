import React, { useContext } from 'react';
import  CustomThemeContextProvider  from 'contexts/theme';
import { Outlet } from 'react-router-dom';
import LeftMenu from 'components/layouts/LeftMenu';
import { AppWrapperStyle } from 'miscs/elements/Styles'
import { BsSun } from "react-icons/bs"
import { IoMoonOutline } from "react-icons/io5"

const Wrapper = ({ child, data, store }) => {
    const { setDarkMode, darkMode } = useContext(CustomThemeContextProvider)
    return ( 
        <AppWrapperStyle child={child}>
            <div className="container_main">
                {/* <TopNav /> */}
                <div className='main_parent'>
                    <LeftMenu child={child} menuData={data} store={store} />
                    <div className="main_sector">
                        <Outlet/>
                        {/* <Navigate to="/signin" /> */}
                    </div>
                </div>
            </div>
            <div className='mode' onClick={()=>setDarkMode(prev=>!prev)}>{darkMode ? <IoMoonOutline/> : <BsSun />}</div>
        </AppWrapperStyle>
    )
};

export default Wrapper;




