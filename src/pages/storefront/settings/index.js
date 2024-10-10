import React, { useState } from 'react'
import Header from 'components/layouts/Header'
import { Link } from 'react-router-dom'
import { WrapperBox } from 'utils/elements/Styles'
import styled from 'styled-components'
import { IoSearchOutline } from 'react-icons/io5'
import { Skeleton, TextInput } from 'components/custom' // Ta
import WarnTrigger from 'components/WarnToolTip'
import { useParams } from 'react-router-dom'
import useMenu from 'utils/hooks/useMenu'
import { useWarning } from 'utils/hooks/useZustand'
import PermissionWrapper from 'components/PermissionWrapper'

const Settings = (props) => {
   const { storeid } = useParams()
   const warnInSetting = useWarning((state) => state.warnAssets.filter((item) => item.group === 'settings' && item.isActive))
   const { enabledMenu, menuLoading } = useMenu({ storeid })

   const [searchWeb, setSearchWeb] = useState('')
   const groupBy = Object.groupBy(
      enabledMenu
         ?.find((item) => item.path === 'settings')
         ?.subMenu.filter((item) => item.name !== '#' && !item.hideSub)
         ?.filter((item) => item.name?.toLowerCase()?.includes(searchWeb.toLowerCase())) ?? [],
      ({ group }) => group
   )

   return (
      <>
         <Header
            title={props.name}
            headAction={
               <TextInput
                  width="250px"
                  addonBefore={<IoSearchOutline />}
                  className="custom_inp"
                  radiusfull
                  onlyInp
                  value={searchWeb}
                  onChange={(_, value) => setSearchWeb(value)}
                  placeholder="Хайх..."
               />
            }
         />
         <WrapperBox padding="0px" margin="0px 0px 30px 0px">
            {menuLoading ? (
               <Skeleton height="400px" />
            ) : (
               Object.keys(groupBy ?? {})?.map((element, index) => {
                  return (
                     <React.Fragment key={index}>
                        <StyledTitle className="title">{element}</StyledTitle>
                        <StyledCardParent>
                           {groupBy[element].map((item, index) => {
                              const PrivateComp = () => {
                                 const foundWarn = warnInSetting.find((element) => element.key === item.path)
                                 return (
                                    <Link to={`${item.path}`} className="card">
                                       <div className="custom_svg">
                                          {item.icon ?? ''} <WarnTrigger size="sm" side="top" data={foundWarn} />{' '}
                                       </div>
                                       <div className="text_parent">
                                          <div className="title one_line">{item.name}</div>
                                          <p className="description">{item.description}</p>
                                       </div>
                                    </Link>
                                 )
                              }
                              if (item.protectedKey) {
                                 return (
                                    <PermissionWrapper key={index} accessKey={item.protectedKey}>
                                       <PrivateComp />
                                    </PermissionWrapper>
                                 )
                              }

                              return <PrivateComp key={index} />
                           })}
                        </StyledCardParent>
                     </React.Fragment>
                  )
               })
            )}

            {/* {props.subMenu
                  ?.filter((item) => item.name?.toLowerCase()?.includes(searchWeb.toLowerCase()))
                  .map((item, index) => {
                     if (item.name === '#' || item.hideSub) return;
                     return (
                        <Link to={`${item.path}`} key={index} className="card">
                           <div className="custom_svg">{item.icon ?? ''}</div>
                           <div className="text_parent">
                              <div className="title one_line">{item.name}</div>
                              <p className="description">{item.description}</p>
                           </div>
                        </Link>
                     );
                  })} */}
            {/* </StyledCardParent> */}
         </WrapperBox>
      </>
   )
}

export default Settings

const StyledTitle = styled.div`
   padding: 24px 12px 0px 20px;
   color: ${(props) => props.theme.lightTextColor};
   font-size: ${(props) => props.theme.fs2};
   font-weight: ${(props) => props.theme.fontSemiBold};
   letter-spacing: 0.2px;
`

const StyledCardParent = styled.div`
   display: grid;
   grid-template-columns: repeat(4, minmax(0, 1fr));
   grid-column-gap: 18px;
   grid-row-gap: 12px;
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   padding: 20px;
   .card {
      all: unset;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      max-height: 100%;
      overflow: hidden;
      gap: 14px;
      cursor: pointer;
      padding: 12px 0px 12px 6px;
      // aspect-ratio: 2 / 0.73;
      border-radius: ${(props) => props.theme.halfBorderRadius};
      .custom_svg {
         height: fit-content;
         position: relative;
         svg {
            font-size: 20px;
            width: 24px;
            height: 24px;
            color: ${(props) => props.theme.mainColor};
            fill: ${(props) => props.theme.mainColor};
         }
      }
      .text_parent {
         .title {
            font-size: ${(props) => props.theme.fs3};
            font-weight: ${(props) => props.theme.fontBold};
            margin-bottom: 10px;
         }
         .description {
            line-height: 18px;
            color: ${(props) => props.theme.lightTextColor};
            font-size: ${(props) => props.theme.fs};
         }
      }

      &:hover {
         background-color: ${(props) => props.theme.bgHover};
      }
   }
`
