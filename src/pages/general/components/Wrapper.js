import React from 'react';
import { Outlet } from 'react-router-dom';
import LeftMenu from 'components/LeftMenu';
import { AppWrapperStyle } from 'miscs/elements/Styles'
import routesGeneral from 'miscs/routesGeneral'

const AppWrapper = ({ menuData }) => {
    return ( 
        <AppWrapperStyle>
            <div className="container_main">
                <div className='main_parent'>
                    <LeftMenu menuData={routesGeneral} />
                    <div className='main_sector'>
                        <Outlet/>
                    </div>
                </div>
            </div>
        </AppWrapperStyle>
    )
};

export default AppWrapper;