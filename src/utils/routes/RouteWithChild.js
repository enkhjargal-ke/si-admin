import React from 'react';
import { Route, Routes } from 'react-router-dom';
// import FormTabHeader from 'pages/storefront/components/layout/FormTabHeader';
import ContentWrapper from 'pages/storefront/components/layout/ContentWrapper';
// import styled from 'styled-components';

const RouteWithChild = ({ data, assets }) => {
   return (
      <Routes>
         {/* <Route path="" element={<ContentComponent />}> */}
            {data.map((El, ind) => {
               if (El.subMenu) {
                  return (
                     <Route key={ind} path={El.path} element={<ContentWrapper assets={assets} />}>
                        {El.subMenu?.map((Item, ind) => {
                           return (
                              // <Route key={ind} path="" element={<FormTabHeader data={El}  />}>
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