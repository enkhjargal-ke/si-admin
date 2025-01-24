import React, { useState } from 'react'
import ReactCountryFlag from 'react-country-flag'
import { CommaPrice } from 'utils/CellRenders'
import * as icons from './dashboard_icons'
import { FaArrowRightLong } from 'react-icons/fa6'
import { IoSearchOutline } from 'react-icons/io5'
import { TextInput } from 'components/custom'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

const IconsOfDevices = {
   desktop: icons.Desktop,
   mobile: icons.Mobile,
   tablet: icons.Tablet,
   Chrome: icons.Chrome,
   Facebook: icons.Facebook,
   Safari: icons.Safari,
   Instagram: icons.Instagram,
   'Mobile Safari': icons.Safari,
   Edge: icons.EdgeChromium,
   EdgeChromium: icons.EdgeChromium,
   Opera: icons.Opera,
   Firefox: icons.Firefox,
   iOS: icons.Ios,
   Android: icons.AndroidOS,
   Samsung: icons.Samsung,
   'Samsung Internet': icons.Samsung,
   Yandex: icons.YandexBrowser,
   'Mac OS': icons.MacOs,
   Windows: icons.Windows,
   Linux: icons.Linux,
}
const RenderData = ({ data, name, hideMore = false }) => {
   const [search, setSearch] = useState('')
   const navigate = useNavigate()
   return (
      <Container>
         {hideMore && (
            <TextInput
               width="250px"
               addonBefore={<IoSearchOutline />}
               className="search_inp"
               radiusfull
               onlyInp
               value={search}
               onChange={(_, value) => setSearch(value)}
               placeholder="Хайх..."
            />
         )}
         <div className="info_wrap">
            <div className="info_section">
               {data
                  ?.filter((it) => it.key.includes(search))
                  ?.map((item, index) => (
                     <div key={index} className="info_item">
                        {name === 'browser' || name === 'os' || name === 'device' ? (
                           <div className="field">
                              <img src={IconsOfDevices[item.key] ?? icons.defaultIcon} /> <span className="labels">{item.key}</span>
                           </div>
                        ) : name === 'referrer' ? (
                           <div className="field">
                              {/* <SocialIcon style={{ width: 16, height: 16, flexShrink: 0 }} url={item?.key} /> */}
                              <span className="label">{item.key}</span>
                           </div>
                        ) : name === 'country' ? (
                           <div className="field">
                              <ReactCountryFlag
                                 countryCode={item.code}
                                 svg
                                 style={{
                                    width: '20px',
                                    height: '13px',
                                 }}
                              />
                              {item.key}
                           </div>
                        ) : (
                           <div className="field">
                              <span className="label">{item.key}</span>
                           </div>
                        )}
                        <div className="stats">
                           <span className="value">{item?.uniq?.value ? CommaPrice(item?.uniq?.value) : CommaPrice(item?.doc_count)}</span>
                           <div className="divider"></div>
                           <span className="per">{CommaPrice(item?.percentage)}%</span>
                        </div>
                     </div>
                  ))}
            </div>
            {!hideMore ? (
               <div className="more" onClick={() => navigate(`analytics?view=${name}`)}>
                  Дэлгэрэнгүй
                  <FaArrowRightLong />
               </div>
            ) : (
               <></>
            )}
         </div>
      </Container>
   )
}

export default RenderData
const Container = styled.div`
   display: flex;
   flex-direction: column;
   height: 100%;
   .more {
      margin-bottom: 25px;
      display: flex;
      gap: 8px;
      cursor: pointer;
      width: max-content;
      align-self: center;
      padding: 10px 20px;
      :hover {
         background: #f5f5f5;
         border-radius: 8px;
      }
   }
   .info_wrap {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
   }
   .info_section {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      .info_item {
         display: flex;
         align-items: center;
         justify-content: space-between;
         font-size: ${(props) => props.theme.fs3};
         font-weight: ${(props) => props.theme.fontSemiBold};
         color: ${(props) => props.theme.textColor};
         .field {
            display: flex;
            align-items: center;
            gap: 14px;
            .labels {
               text-transform: capitalize;
            }
            .label {
               text-overflow: ellipsis;
               width: 280px;
               white-space: nowrap;
               overflow: hidden;
            }
            img {
               width: 16px;
               height: 16px;
               // font-size: 18px;
            }
         }
         .stats {
            display: flex;
            gap: 4px;
            .divider {
               border-left: 1px solid #6e6e6e;
            }
            .per {
               color: #6e6e6e;
            }
         }
      }
   }
`
