import React from 'react'
import Header from 'components/layouts/Header'
import { WrapperBox } from 'utils/elements/Styles'
import styled from 'styled-components'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Skeleton } from 'components/custom'
// import { Design } from 'components/svgs/menu';
import { formatDateToCustomISO } from 'utils/config/CustomTimeZone'
import { IoSettingsOutline } from 'react-icons/io5'
import { PiEyeLight } from 'react-icons/pi'
import { TfiPencil } from 'react-icons/tfi'
import { GoLinkExternal } from 'react-icons/go'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'
import { Star } from 'components/svgs/menu'
import { getWeb } from 'pages/general/components/useQueryFn'

const MainAction = (props) => {
   const navigate = useNavigate()
   const { storeid } = useParams()
   const { data, isLoading } = getWeb({ storeid })

   return (
      <>
         <Header
            headerAsset={props?.headerAsset}
            title={props.name}
            // style="padding:30px 0px"
            headAction={
               <CustomUpgradeButton>
                  <Button fullradius className="custom_button" icon={<Star />} onClick={() => navigate(`/plan?webid=${storeid}&type=redirect`)}>
                     Багц шинэчлэх
                  </Button>
               </CustomUpgradeButton>
            }
         />
         <WrapperBox padding="25px">
            {isLoading ? (
               <Skeleton height="240px" />
            ) : (
               <StyledMainAction>
                  <div className="image_parent">
                     <div className="thumbnail">
                        <img className="thum_md" src={data?.renderData?.mainconfig?.thumbnail ?? process.env.PUBLIC_URL + `/img/landing_placeholder.jpeg`} alt="img" />
                        <img className="thum_sm" src={data?.renderData?.mainconfig?.thumbnail_sm ?? process.env.PUBLIC_URL + `/img/landing_placeholder.jpeg`} alt="img" />
                        <div className="plan_ribbon">{data?.plan?.name}</div>
                     </div>
                  </div>
                  <div className="info_action_parent">
                     <div className="section">
                        <div className="title">{data?.name}</div>
                        <div className="items">
                           {/* <span className="field">Үүсгэсэн:</span> */}
                           {/* <span className="value">{data?.createdAt?.replace('T', ' / ')?.slice(0, 18)} - д үүсгэсэн</span> */}
                           <span className="value">{formatDateToCustomISO(new Date(data?.createdAt))?.slice(0, 16)?.replace('T', ' / ')} - т үүсгэсэн</span>
                        </div>
                     </div>
                     <div className="section">
                        <div className="items">
                           <span className="field">Домайн:</span>
                           <span className="value">
                              <a href={`https://${data?.domain?.replace(`.siro.mn`, '')}.siro.mn`} rel="noreferrer" target="_blank" className="domain one_line">
                                 https://{data?.domain?.replace(`.siro.mn`, '')}.siro.mn <GoLinkExternal />
                              </a>
                           </span>
                        </div>
                        <div className="items">
                           <span className="field">Байршуулалт: </span>
                           <span className="value_active">{data?.deploymentStatus}</span>
                           {/* <TagActive isActive={data?.deploymentStatus === 'SUCCESS'}>{data?.deploymentStatus}</TagActive> */}
                        </div>
                     </div>
                     {/* onClick={() => window.open(`${window.urls.builder}/${data.id}?slug=/&type=page`, '_blank')} */}
                     <div className="actions_parent">
                        <PermissionWrapper accessKey={permissionKey.builder_access} fullradius>
                           <Button onClick={() => window.open(`${window.urls.builder}/${storeid}?slug=/&type=page`, '_blank')} className="custom" icon={<TfiPencil />} fullradius>
                              Web Builder
                           </Button>
                        </PermissionWrapper>

                        <hr />
                        <Button
                           onClick={() => window.open(`https://${data?.domain?.replace(`.siro.mn`, '')}.siro.mn`, '_blank')}
                           className="customv2"
                           icon={<PiEyeLight />}
                           fullradius
                           variant="default"
                        >
                           Веб харах
                        </Button>
                        <hr />
                        <Button onClick={() => navigate(`/webspaces/${storeid}/settings/websettings`)} className="customv2" icon={<IoSettingsOutline />} fullradius variant="default">
                           Веб тохиргоо
                        </Button>
                     </div>
                  </div>
               </StyledMainAction>
            )}
         </WrapperBox>
      </>
   )
}

export default MainAction

const CustomUpgradeButton = styled.div`
   .custom_button {
      background-color: #9a27d5;
      border: 1px solid #9a27d5;
      svg {
         width: 19px;
         height: 19px;
      }
      &:hover {
         background-color: #9a27d5;
      }
   }
`

const StyledMainAction = styled.div`
   display: grid;
   grid-template-columns: 300px 1fr;
   grid-gap: 30px;
   height: 240px;
   font-size: ${(props) => props.theme.fs2};
   .actions_parent {
      display: flex;
      align-items: center;
      gap: 20px;
      hr {
         display: inline-block;
         min-height: 100%;
         min-width: 1px;
         width: 1px;
         background-color: ${(props) => props.theme.sectionBorderColor};
         margin: 0px;
         padding: 0px;
         border: none;
      }
      .custom {
         padding: 0px 18px;
         svg {
            width: 18px;
            height: 18px;
         }
      }
      .customv2 {
         border: none;
      }
   }
   .info_action_parent {
      padding: 6px 0px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .section {
         display: flex;
         flex-direction: column;
         gap: 12px;
         .items {
            display: flex;
            align-items: center;
            gap: 6px;
            .field {
               color: ${(props) => props.theme.lightTextColor};
               font-weight: ${(props) => props.theme.fontBold};
            }
            .value_active {
               color: ${(props) => props.theme.mainColor};
               font-weight: ${(props) => props.theme.fontBold};
               font-size: ${(props) => props.theme.fs};
            }
            .domain {
               color: ${(props) => props.theme.textColor};
               text-decoration: none;
               display: flex;
               align-items: center;
               gap: 6px;
               &:hover {
                  text-decoration: underline;
               }
               svg {
                  font-size: 14px;
               }
            }
         }
      }
      .title {
         font-size: ${(props) => props.theme.fs5};
         font-weight: ${(props) => props.theme.fontBold};
         /* margin-bottom: 2px; */
      }
   }
   .image_parent {
      /* background-color: ${(props) => (props.theme.isDark ? props.theme.bgHover : `#dfe5eb`)}; */
      background-color: ${(props) => props.theme.sectionBorderColor};
      border-radius: ${(props) => props.theme.halfBorderRadius};

      .thumbnail {
         width: 100%;
         height: 100%;
         /* padding: 2.2rem; */
         position: relative;
         .plan_ribbon {
            position: absolute;
            z-index: 2;
            left: -10px;
            top: 6px;
            background-color: #868aa5;
            color: #fff;
            line-height: 20px;
            padding: 2px 10px;
            border-radius: 3px;
            font-size: 10px;
            font-weight: ${(props) => props.theme.fontBold};
            text-transform: uppercase;
            letter-spacing: 0.6px;
         }
         .thum_md {
            width: 220px;
            height: auto;
            aspect-ratio: 2 / 1.4;
            object-fit: cover;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            position: absolute;
            z-index: 2;
            left: 20px;
            top: 54%;
            transform: translate(0%, -50%);
            box-shadow: ${(props) =>
               props.theme.isDark ? ` 0 4px 8px 0 rgba(255, 255, 255, 0.12), 0 6px 20px 0 rgba(255, 255, 255, 0.15)` : ` 0 4px 8px 0 rgba(0, 0, 0, 0.12), 0 6px 20px 0 rgba(0, 0, 0, 0.15)`};
         }
         .thum_sm {
            position: absolute;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            width: 55px;
            aspect-ratio: 1 / 1;
            height: auto;
            object-fit: cover;
            left: 210px;
            bottom: 20px;
            z-index: 2;
            background-color: ${(props) => props.theme.boxBackground};
            box-shadow: ${(props) =>
               props.theme.isDark ? ` 0 4px 8px 0 rgba(255, 255, 255, 0.12), 0 6px 20px 0 rgba(255, 255, 255, 0.15)` : ` 0 4px 8px 0 rgba(0, 0, 0, 0.12), 0 6px 20px 0 rgba(0, 0, 0, 0.15)`};
         }
      }
   }
`
