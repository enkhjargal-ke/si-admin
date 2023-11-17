// import React from 'react';
// import styled from 'styled-components';
// import Header from 'components/layouts/Header';
// import { Skeleton } from 'components/custom';
// import { WrapperBox } from 'utils/elements/Styles';
// import TranslateInput, { TextInput } from './TranslateInput';

// const ContentTable = ({ isLoading, saveAction, data, pageAsset, deflang, secondLang, onChange, rowSaveAction, autoLoading }) => {

//    return (
//       <Container>
//          <Header className="header_v2" title="Орчуулга" onClick={saveAction} btntext="Хадгалах" Icon={() => null} />
//          <WrapperBox padding="0px" className="content_wrapper">
//             <div className="title">{data?.[pageAsset['name'].key]?.[deflang]}</div>
//             {isLoading ? (
//                <Skeleton height="220px" />
//             ) : (
//                <div className="table_parent">
//                   <table>
//                      <colgroup>
//                         <col width="200px" />
//                         <col />
//                         <col />
//                         <col width="110px" />
//                      </colgroup>
//                      <thead>
//                         <tr>
//                            <th></th>
//                            <th>Монгол</th>
//                            <th>Англи</th>
//                            <th></th>
//                         </tr>
//                      </thead>
//                      <tbody>
//                         {Object.keys(pageAsset)?.map((item, ind) => {
//                            const defValue = pageAsset[item].childKey
//                               ? data?.[pageAsset[item].key]?.[pageAsset[item].childKey]?.[deflang]
//                               : data?.[pageAsset[item].key]?.[deflang];

//                            const secondValue = pageAsset[item].childKey
//                               ? secondLang?.[pageAsset[item].key]?.[pageAsset[item].childKey]
//                               : secondLang?.[pageAsset[item].key];

//                            return (
//                               <tr key={ind}>
//                                  <td>{pageAsset[item].title}</td>
//                                  <td className="with_content withpadding content_disabled">
//                                     <div className="disabled one_line">{defValue}</div>
//                                     <div className="ghost" />
//                                  </td>
//                                  <td className="with_content">
//                                     <TranslateInput
//                                        value={secondValue}
//                                        mutateLoading={autoLoading}
//                                        onChange={(value) => onChange(value, pageAsset[item].key, pageAsset[item].childKey)}
//                                        rowSaveAction={(type) =>
//                                           rowSaveAction(type, defValue, pageAsset[item].key, pageAsset[item].childKey)
//                                        }
//                                        pholder={defValue}
//                                        Content={TextInput}
//                                     />
//                                  </td>
//                                  <td>
//                                     <div className={`status ${secondValue ? `active` : ``}`}>
//                                        {secondValue ? `Орчуулагдсан` : `Орчуулаагүй`}
//                                     </div>
//                                  </td>
//                               </tr>
//                            );
//                         })}

//                         {/* <tr >
//                         <td className='first'>description</td>
//                         <td className='with_content content_disabled'><RichText width="200px" className="custom_richtext" labelClassName="custom_label" /><div className='ghost' /></td>
//                         <td className='with_content'><RichText width="200px" className="custom_richtext" labelClassName="custom_l" /></td>
//                         <td ><div className='status'>Орчуулаагүй</div></td>
//                      </tr> */}
//                         {/* <tr>
//                         <td className='first'>title</td>
//                         <td className='with_content withpadding content_disabled'>first<div className='ghost' /></td>
//                         <td className='with_content'><TranslateInput Content={TextInput} /></td>
//                         <td ><div className='status'>Орчуулаагүй</div></td>
//                      </tr> */}
//                      </tbody>
//                   </table>
//                </div>
//             )}
//          </WrapperBox>
//       </Container>
//    );
// };

// export default ContentTable;

// const Container = styled.div`
//    padding: 25px;
//    max-height: 100%;
//    overflow-y: auto;
//    .content_wrapper {
//       border: 1px solid ${(props) => props.theme.sectionBorderColor};
//       .title {
//          font-size: ${(props) => props.theme.fs3};
//          color: ${(props) => props.theme.lightTextColor};
//          font-weight: ${(props) => props.theme.fontSemiBold};
//          padding: 24px 16px;
//       }
//       .table_parent {
//          table {
//             font-size: ${(props) => props.theme.fs2};
//             border-collapse: separate;
//             table-layout: fixed;
//             border-spacing: 0px;
//             width: 100%;
//             th {
//                border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
//                text-align: start;
//                padding: 1.2rem 0.75rem;
//             }
//             td {
//                padding: 0.75rem;
//                // text-overflow: ellipsis;
//                // white-space: nowrap;
//                // overflow: hidden;
//                // max-width:100%;
//                // width:100%;
//                border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
//                border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
//                &:last-child {
//                   border-right: none;
//                }
//                .status {
//                   width: fit-content;
//                   font-size: 10px;
//                   background-color: ${(props) => props.theme.inputBackground};
//                   padding: 5px 10px;
//                   font-weight: ${(props) => props.theme.fontSemiBold};
//                   opacity: 0.8;
//                   border-radius: 3px;
//                   color: ${(props) => props.theme.lightTextColor};
//                }
//                .active {
//                   background-color:  ${(props) => props.theme.isDark?props.theme.bgHover:`#c8e8d6`};
//                   color:${(props) => props.theme.isDark?"limegreen":props.theme.lightTextColor};
//                   opacity: 1;
//                }
//             }
//             // .first{
//             //    display:flex;
//             // }
//             .with_content {
//                padding: 0rem;
//                .custom_label {
//                   display: none;
//                }
//                .custom_l {
//                   position: absolute;
//                   z-index: 2;
//                   top: 40px;
//                   right: 1px;
//                }
//                .custom_richtext {
//                   .ck.ck-toolbar {
//                      border: none;
//                   }
//                   .ck,
//                   .ck-editor__main > .ck-editor__editable {
//                      background: ${(props) => props.theme.boxBackground};
//                   }
//                   ck,
//                   .ck-editor__editable_inline {
//                      border: none;
//                   }
//                   .ck,
//                   .ck-icon {
//                      font-size: 0.962em;
//                   }
//                   .ck-blurred {
//                      border: none;
//                      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
//                   }
//                   .ck-focused {
//                      border: 1px solid ${(props) => props.theme.mainColor};
//                   }
//                }
//             }
//             .withpadding {
//                padding: 0.75rem;
//             }
//             .content_disabled {
//                position: relative;
//                .disabled {
//                   opacity: 0.5;
//                }
//                .ghost {
//                   position: absolute;
//                   z-index: 3;
//                   top: 0;
//                   left: 0;
//                   right: 0;
//                   bottom: 0;
//                   background-color: ${({ theme }) => theme.isDark ? `rgba(255,255,255,0.07)` :theme.inputBackground};
//                }
//             }
//          }
//       }
//    }
//    .header_v2 {
//       padding-top: 0px;
//    }
// `;
