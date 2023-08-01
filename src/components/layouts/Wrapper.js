import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Loading from 'miscs/Loading';
import LeftMenu from 'components/layouts/LeftMenu';
import { AppWrapperStyle } from 'miscs/elements/Styles'

const Wrapper = ({ child, data, store }) => {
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
        </AppWrapperStyle>
    )
};

export default Wrapper;




