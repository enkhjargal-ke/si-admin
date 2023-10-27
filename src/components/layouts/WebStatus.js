// ashiglahgui bol delete hiine

// import React from 'react';
// import { useParams } from 'react-router-dom';
// import { getWeb } from 'pages/general/components/useQueryFn';
// import styled from 'styled-components';
// import { rotate } from 'components/custom/Loading';
// import { QueueAnimate } from 'components/custom/utils/Animated';
// // import { useCheckPlan } from 'pages/general/components/useQueryFn';
// import { Tag } from 'antd';
// import { FaRegCircleCheck } from 'react-icons/fa6';
// import { MdWorkspacePremium } from 'react-icons/md';

// const WebStatus = ({ children }) => {
//    const { storeid } = useParams();
//    const { webData } = getWeb({ storeid });

//    return (
//       <StyledWebStatus>
//          {children}
//          <QueueAnimate className="info_parent" renderDelay={1000}>
//             <QueueAnimate className="sector">
//                <div className="headerofsector">
//                   <span onClick={() => window.open(`https://${webData?.domain}`, '_blank')} className="text">{webData?.domain}</span>
//                </div>
//                <div className="items_info">
//                   <span className="field one_line">Веб нэр:</span>
//                   <span className="value one_line">{webData.name}</span>
//                </div>
//                <div className="items_info">
//                   <span className="field one_line">Төлөв:</span>
//                   <Tag
//                      icon={webData.deploymentStatus === 'SUCCESS' ? <FaRegCircleCheck /> : false}
//                      color={webData.deploymentStatus === 'SUCCESS' ? `green` : `geekblue`}
//                   >
//                      {webData.deploymentStatus}
//                   </Tag>
//                </div>
//                <div className="items_info">
//                   <span className="field one_line">Үүсгэсэн :</span>
//                   <span className="value one_line">{webData.createdAt?.slice(0, 10)}</span>
//                </div>
//             </QueueAnimate>

//             <QueueAnimate className="sector">
//                <div className="headerofsector">
//                   <span className="text">Багцын мэдээлэл</span>
//                </div>

//                <div className="items_info">
//                   <span className="field one_line">Багц:</span>
//                   <Tag icon={webData.deploymentStatus === 'SUCCESS' ? <MdWorkspacePremium /> : false} color="geekblue">
//                      {webData.plan?.name}
//                   </Tag>
//                </div>
//             </QueueAnimate>
//          </QueueAnimate>
//       </StyledWebStatus>
//    );
// };

// export default WebStatus;

// const StyledWebStatus = styled.div`
//    height: 100%;
//    display: flex;
//    flex-direction: column;
//    justify-content: space-between;
//    .info_parent {
//       margin-top: 25px;
//       font-size: ${(props) => props.theme.fs};
//       color: ${(props) => props.theme.lightTextColor};
//       border-top: 1px solid ${(props) => props.theme.lightMainColor};
//       padding: 30px 20px;
//       display: flex;
//       flex-direction: column;
//       gap: 30px;
//       .sector {
//          .headerofsector {
//             border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
//             padding-bottom: 10px;
//             margin-bottom: 16px;
//             .text {
//                color: ${(props) => props.theme.textColor};
//                font-weight:  ${props=>props.theme.fontSemiBold};
//                cursor: pointer;
//                &:hover {
//                   opacity: 0.8;
//                }
//             }
//          }
//          .items_info {
//             display: flex;
//             align-items: center;
//             justify-content: space-between;
//             gap: 12px;
//             margin-bottom: 17px;
//             .value {
//                font-weight:  ${props=>props.theme.fontSemiBold};
//             }
//             .field {
//                font-weight:  ${props=>props.theme.fontSemiBold};
//             }
//             .ant-tag {
//                display: flex;
//                align-items: center;
//                gap: 7px;
//                margin-inline-end: 0px;
//                line-height: 20px;
//                font-weight:  ${props=>props.theme.fontSemiBold};
//                text-transform: lowercase;
//                width: 90px;
//                min-width: 90px;
//                span {
//                   ::first-letter {
//                      text-transform: uppercase;
//                   }
//                }
//                svg {
//                   font-size: 11px;
//                }
//                .loading {
//                   animation: ${rotate} 1.2s linear infinite;
//                }
//             }
//          }
//       }
//    }
// `;
