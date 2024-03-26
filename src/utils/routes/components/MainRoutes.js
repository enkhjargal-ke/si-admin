import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import PrivateRoute from 'components/layouts/PrivateRoute'
import Wrapper from 'components/layouts/Wrapper'
const ChildWrap = React.lazy(() => import('pages/storefront/components/ChildWrap'))
const LandingPage = React.lazy(() => import('pages/general/landing'))
const ProfilePage = React.lazy(() => import('pages/general/profile'))
const Plan = React.lazy(() => import('pages/general/plan/index'))
const Signin = React.lazy(() => import('pages/_auth/Signin'))
const Signup = React.lazy(() => import('pages/_auth/Signup'))
const ChangePasswordPage = React.lazy(() => import('pages/_auth/ChangePassword'))
// const Wrapper = React.lazy(() => import('components/layouts/Wrapper'));
import routesGeneral from 'utils/routes/routesGeneral'
import RoutesStore from 'utils/routes/routesStore'
import NotFound from 'components/custom/404'
import { LoadWithSkeleton } from 'components/custom'

const MainRoutes = () => {
   return (
      <Routes>
         <Route path="/" element={<PrivateRoute toSign={true} />}>
            <Route path={`/webspaces/:storeid`} element={<Wrapper data={RoutesStore} withStore />}>
               {RoutesStore.map((El, ind) => {
                  return El.subMenu ? (
                     <Route key={ind} path={El.path} element={<ChildWrap />}>
                        {El.subMenu?.map((Item, ind) => {
                           if (Item.push) return
                           return (
                              <Route
                                 path={Item.path}
                                 key={ind}
                                 // element={<Item.Component headerAsset={El.hideSub ? undefined : { name: El.name, path: El.name }} {...Item} subMenu={Item.hideSub ? El.subMenu : undefined} />}
                                 element={
                                    <Item.Component
                                       headerAsset={El.hideSub ? { name: El.name, path: El.path, chainHead: El.chainHead } : { name: El.name }}
                                       {...Item}
                                       subMenu={Item.hideSub ? El.subMenu : undefined}
                                    />
                                 }
                              />
                           )
                        })}
                     </Route>
                  ) : (
                     <React.Fragment key={ind}>
                        <Route path={El.path}  element={El.Component ? <El.Component {...El} /> : null} />
                        {El.depth && <Route path={`${El.path}/${El.depth.path}`} element={El.depth.Component ? <El.depth.Component {...El.depth} /> : null} />}
                     </React.Fragment>
                  )
               })}
               <Route path="profile" element={<ProfilePage />} />
            </Route>

            <Route path="/" element={<Wrapper data={routesGeneral} />}>
               <Route index element={<LandingPage />} />
               <Route path="/plan" element={<Plan />} />
               <Route path="/profile" element={<ProfilePage />} />
            </Route>
         </Route>

         <Route path="/" element={<PrivateRoute />}>
            <Route
               path="/signin"
               element={
                  <Suspense fallback={<LoadWithSkeleton type="middlecard" load={true} />}>
                     <Signin />
                  </Suspense>
               }
            />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/changepassword" element={<ChangePasswordPage />} />
         </Route>

         <Route path="*" element={<NotFound />} />
      </Routes>
   )
}

export default MainRoutes
