// import React from 'react';
// import styled from 'styled-components';
// import { IoAdd } from 'react-icons/io5';
// import { IoMdCheckmark } from 'react-icons/io';

// const WebList = ({ data, selected, navigate }) => {
//    const Actions = (url) => {
//       navigate?.(url);
//    };

//    return (
//       <StyledWebList>
//          <div className="header">
//             <span className="new" onClick={() => Actions(`/?create=true`)}>
//                <IoAdd /> Шинээр үүсгэх
//             </span>
//          </div>
//          <div className="weblist">
//             {data?.map((item, i) => {
//                return (
//                   <div
//                      onClick={() => Actions(`/webspaces/${item.id}/mainsetting`)}
//                      key={i}
//                      className={`items ${item.id === selected.id ? `active` : ``}`}
//                   >
//                      <div className="image">
//                         <img
//                            src={
//                               item.renderData?.mainconfig?.thumbnail && item.renderData?.mainconfig?.thumbnail !== ''
//                                  ? item.renderData?.mainconfig?.thumbnail
//                                  : process.env.PUBLIC_URL + `/img/landing_placeholder.jpeg`
//                            }
//                            alt="logo"
//                         />
//                      </div>
//                      <div className="mainsector">
//                         <div className="title">{item.name}</div>
//                         <div className="desc">
//                            {item?.domain?.length > 30 ? item?.domain?.slice(-14)?.replace('.siro', '...siro') : item?.domain}
//                         </div>
//                      </div>
//                      {item.id === selected.id && (
//                         <div className="last">
//                            <IoMdCheckmark />
//                         </div>
//                      )}
//                   </div>
//                );
//             })}
//          </div>
//          <div className="footer">
//             <span onClick={() => Actions('/')} className="item">
//                Нүүр хуудас
//             </span>
//          </div>
//       </StyledWebList>
//    );
// };

// export default WebList;

// const StyledWebList = styled.div`
//    width: 400px;
//    .header {
//       padding: 15px 20px;
//       border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
//       color: ${(props) => props.theme.mainColor};
//       display: flex;
//       align-items: center;
//       justify-content: flex-end;
//       .new {
//          cursor: pointer;
//          display: flex;
//          gap: 10px;
//          align-items: center;
//          svg {
//             font-size: 18px;
//          }
//          &:hover {
//             opacity: 0.7;
//          }
//       }
//    }
//    .footer {
//       color: ${(props) => props.theme.mainColor};
//       font-weight: ${(props) => props.theme.fontSemiBold};
//       text-align: center;
//       padding: 15px 20px;
//       border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
//       .item {
//          cursor: pointer;
//          &:hover {
//             opacity: 0.7;
//          }
//       }
//    }
//    .weblist {
//       max-height: 50dvh;
//       overflow-y: auto;
//       .items {
//          cursor: pointer;
//          padding: 10px 20px;
//          border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
//          display: flex;
//          align-items: center;
//          gap: 15px;
//          .last {
//             display: flex;
//             justify-content: center;
//             svg {
//                font-size: 18px;
//                color: ${(props) => props.theme.lightTextColor};
//             }
//          }
//          .mainsector {
//             flex: 1;
//             .title {
//                margin-bottom: 8px;
//                font-size: ${(props) => props.theme.fs2};
//                font-weight: ${(props) => props.theme.fontSemiBold};
//             }
//             .desc {
//                color: ${(props) => props.theme.lightTextColor};
//                font-size: ${(props) => props.theme.fs};
//             }
//          }
//          .image {
//             width: 65px;
//             border-radius: 5px;
//             overflow: hidden;
//             aspect-ratio: 16 / 9;
//             img {
//                width: 100%;
//                height: 100%;
//                object-fit: cover;
//             }
//          }
//          &:hover {
//             background-color: ${(props) => props.theme.lightMainColor};
//          }
//       }
//       .active {
//          background-color: ${(props) => props.theme.lightMainColor};
//       }
//    }
// `;
