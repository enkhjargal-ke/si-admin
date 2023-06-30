import React, { useContext, Suspense } from 'react';
import CustomThemeContextProvider from 'contexts/theme';
import { Outlet } from 'react-router-dom';
import Loading from 'miscs/Loading';
import LeftMenu from 'components/layouts/LeftMenu';
import { AppWrapperStyle } from 'miscs/elements/Styles'
import { BsSun } from "react-icons/bs"
import { IoMoonOutline } from "react-icons/io5"
import { FloatButton } from 'antd';

const Wrapper = ({ child, data, store }) => {
    const { setDarkMode, darkMode } = useContext(CustomThemeContextProvider)
    return (
        <AppWrapperStyle child={child}>
            <div className="container_main">
                {/* <TopNav /> */}
                <div className='main_parent'>
                    <LeftMenu child={child} menuData={data} store={store} />
                    <div className="main_sector">
                        <Suspense fallback={<Loading load={true} inside={true} />}>
                            <Outlet />
                        </Suspense>
                        {/* <Navigate to="/signin" /> */}
                    </div>
                </div>
            </div>
            <FloatButton style={{ "width": "50px", "height": "50px" }} onClick={() => setDarkMode(prev => !prev)} icon={darkMode ? <IoMoonOutline /> : <BsSun />} />
        </AppWrapperStyle>
    )
};

export default Wrapper;




