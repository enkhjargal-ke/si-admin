import React from 'react';
import { Outlet } from 'react-router-dom';
import LeftMenu from 'components/layouts/LeftMenu';
import { AppWrapperStyle } from 'miscs/elements/Styles'
import { BsSun } from "react-icons/bs"

const Wrapper = ({ child, data, store }) => {
 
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
            <div className='mode'><BsSun /></div>
        </AppWrapperStyle>
    )
};

export default Wrapper;




