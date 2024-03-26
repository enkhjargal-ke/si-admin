import React from 'react'
import { HeadTitle } from 'utils/elements/Styles'
import { RiAddLine } from 'react-icons/ri'
import styled from 'styled-components'
import { useParams, useNavigate } from 'react-router-dom'
import { Skeleton, Button } from 'components/custom'
import RouteHeader from 'components/RouteHeader'
import { useTheme } from 'utils/hooks/useZustand'
import PermissionWrapper from 'components/PermissionWrapper'
// import { FaSun, FaMoon } from 'react-icons/fa';

const Header = ({ title, onClick, btntext, isLoading, initialLoad, Icon, className, htmlType, backAction, headAction = null, style = '', headerAsset, ...props }) => {
   const navigate = useNavigate()
   const { menuOpen } = useTheme()
   const { storeid } = useParams()

   return (
      <>
         {/* {headerAsset ? <h1>hehehehehe</h1> : ''} */}
         {!!headerAsset && (!menuOpen || headerAsset.chainHead) && (
            <StyledRoute>
               <RouteHeader
                  className="custom_header"
                  height="auto"
                  data={[
                     { title: headerAsset?.name, onClick: () => (headerAsset?.path ? navigate(`/webspaces/${storeid}/${headerAsset?.path}`) : null) },
                     {
                        title: title,
                        isActive: true,
                     },
                  ]}
               />
            </StyledRoute>
         )}

         <HeadTitle className={className ?? ''} customStyle={style ?? ''} headerAsset={headerAsset && (!menuOpen || headerAsset.chainHead) ? `true` : ``}>
            {initialLoad ? (
               <Skeleton height="40px" width="300px" />
            ) : (
               <div className="text">
                  {backAction} {title}
               </div>
            )}
            <div className="addition">
               {headAction ?? null}
               {(onClick || htmlType) && (
                  <PermissionWrapper forceSkip={!props.protectedKey || initialLoad} accessKey={props.protectedKey}>
                     <Button loading={isLoading} variant="primary" type={htmlType ?? 'button'} icon={Icon ? <Icon /> : <RiAddLine />} onClick={onClick}>
                        {btntext ?? `Нэмэх`}
                     </Button>
                  </PermissionWrapper>
               )}
            </div>
         </HeadTitle>
      </>
   )
}

export default Header

const StyledRoute = styled.div`
   .custom_header {
      padding: 14px 0px 6px 0px;
   }
`

export const HeaderWithItem = ({ initialLoad, onClick, btntext, isLoading, headAction = null, Icon, className, title, htmlType }) => {
   // const { darkMode, setDarkMode } = useThemeCtx();

   return (
      <Container className={className}>
         {initialLoad ? <Skeleton height="40px" /> : <div className="text"> {title}</div>}
         <div className="custom">
            {headAction}
            {/* <div className='switch_theme'>
                  <button onClick={() => setDarkMode(false)} className={`switchbtn ${darkMode?``:`active`}`}><FaSun /></button>
                  <button onClick={() => setDarkMode(true)} className={`switchbtn ${darkMode?`active`:``}`}><FaMoon /></button>
               </div> */}
            {(onClick || htmlType) && (
               <Button loading={isLoading} type={htmlType ?? 'button'} icon={Icon ? <Icon /> : <RiAddLine />} onClick={onClick} fullradius>
                  {btntext ?? `Нэмэх`}
               </Button>
            )}
         </div>
      </Container>
   )
}

const Container = styled(HeadTitle)`
   width: 100%;
   transition: all 0.3s ease;
   .text {
      transition: all 0.3s ease;
   }
   .custom {
      display: flex;
      align-items: center;
      gap: 35px;
      button {
         svg {
            font-size: 19px;
         }
         height: 35px;
         padding: 6px 15px;
      }
   }
`

import Sticky from 'components/custom/utils/Sticky'

export const StickyHeader = (props) => {
   return (
      <StyledHead>
         <Sticky className="header_parent" stuckClasses="inscroll">
            <HeaderWithItem {...{ ...props }} className={`header ${props.className}`} />
         </Sticky>
      </StyledHead>
   )
}

const StyledHead = styled(Sticky)`
   display: flex;
   justify-content: center;
   position: sticky;
   top: 0;
   left: 0;
   z-index: 1;
   width: 100%;
   margin-bottom: 25px;
   .header_parent {
      width: 100%;
      display: flex;
      justify-content: center;
   }
   .header {
      padding-top: 25px;
      padding-bottom: 20px;
      width: 1300px;
      align-self: flex-start;
   }
   .inscroll {
      background-color: ${(props) => props.theme.boxBackground};
      box-shadow: 0 1px 5px 0 rgba(41, 85, 115, 0.21);
      .header {
         padding: 10px 25px;
         .text {
            transition: all 0.3s ease;
            font-size: ${(props) => props.theme.fs3};
         }
      }
   }
`
