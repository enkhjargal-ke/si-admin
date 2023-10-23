import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MenuList from 'pages/storefront/components/MenuList';
import CollectionTabHeader from 'pages/storefront/content/components/CollectionTabHeader';
// import styled from 'styled-components';

const RouteWithChild = ({ data }) => {
   return (
      <Routes>
         {/* <Route path="" element={<ContentComponent />}> */}
            {data.map((El, ind) => {
               if (El.subMenu) {
                  return (
                     <Route key={ind} path={El.path} element={<CollectionTabHeader data={El} />}>
                        {El.subMenu?.map((Item, ind) => {
                           return (
                              // <Route key={ind} path="" element={<CollectionTabHeader data={El}  />}>
                                 <Route path={Item.path} key={ind} element={<Item.Component {...Item} />} />
                              // </Route>
                           );
                        })}
                     </Route>
                  );
               }
               return (
                  // <Route key={ind} path="" element={<ContentComponent />}>
                     <Route path={El.path} key={ind} element={El.Component ? <El.Component {...El} /> : null} />
                  // </Route>
               );
            })}
         {/* </Route> */}
      </Routes>
   );
};

export default RouteWithChild;

// const ContentComponent = ({ data }) => {
//    // if(hideHead){
//       // return <Outlet />
//    // }
//    return <CollectionTabHeader data={data} />
// };


// const ContentComponent = ({ data }) => {
//    return(
//       <StyledComponent>
//          <MenuList data={data} />
//          <div className='child_sector'>
//             <Outlet />
//          </div>
//       </StyledComponent>
//    )
// };

// const StyledComponent = styled.div`
//    display:flex;
//    .child_sector{
//       flex-grow:1;
//       padding:0px 30px;
//    }
// `
