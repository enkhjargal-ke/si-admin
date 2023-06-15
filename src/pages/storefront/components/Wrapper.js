import React from 'react';
import { Outlet } from 'react-router-dom';
import LeftMenu from 'components/LeftMenu';
import { AppWrapperStyle } from 'miscs/elements/Styles'
// import TopNav from './TopNav';
import routesStore from 'miscs/routesStore'

const Wrapper = () => {
    return ( 
        <AppWrapperStyle>
            <div className="container_main">
                {/* <TopNav /> */}
                <div className='main_parent'>
                    <LeftMenu menuData={routesStore} store />
                    <LeftMenu menuData={routesStore} store second="true" />
                    <div className='main_sector'>
                        <Outlet/>
                    </div>
                </div>
            </div>
        </AppWrapperStyle>
    )
};

export default Wrapper;


