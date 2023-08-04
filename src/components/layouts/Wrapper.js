import React, { Suspense, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { setDate } from "hooks/useAuth"
import { useCookies } from 'react-cookie';
import Loading from 'miscs/Loading';
import LeftMenu from 'components/layouts/LeftMenu';
import { AppWrapperStyle } from 'miscs/elements/Styles'

const Wrapper = ({ child, data, store }) => {
    const { storeid } = useParams()
    const [ , setCookie, removeCookie ] = useCookies(['webid']);

    useEffect(() =>{
        if(storeid){
            setCookie('webid', storeid, { path: '/', expires:setDate(), domain:process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite:'Lax' })
        }else{
            removeCookie('webid', { path: '/', domain:process.env.REACT_APP_AUTH_COOKIE_STORAGE_DOMAIN, sameSite:'Lax' })
        }
    },[storeid])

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




