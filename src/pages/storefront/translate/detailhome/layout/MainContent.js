import React from 'react';
import styled from 'styled-components';
import Header from 'components/layouts/Header';
import RichText from 'pages/storefront/content/components/RichText';
import { WrapperBox } from 'utils/elements/Styles';

const MainContent = () => {
   const saveAction = () => {
      return null;
   };

   return (
      <Container>
         <Header className="header_v2" title="Орчуулга" onClick={saveAction} btntext="Хадгалах" Icon={() => null} />
         <WrapperBox padding="0px" className="content_wrapper">
            <div className="title">title</div>
            <div className="table_parent">
               <table>
                  <colgroup>
                     <col width="150px" />
                     <col />
                     <col />
                     <col width="100px" />
                  </colgroup>
                  <thead>
                     <tr>
                        <th></th>
                        <th>Монгол</th>
                        <th>Англи</th>
                        <th>status</th>
                     </tr>
                  </thead>
                  <tbody>
                     <tr>
                        <td>title</td>
                        <td className='with_content'>first</td>
                        <td className='with_content'>first</td>
                        <td>first</td>
                     </tr>
                     <tr>
                        <td>description</td>
                        <td className='with_content'><RichText labelClassName="custom_label" /></td>
                        <td className='with_content'><RichText labelClassName="custom_l" /></td>
                        <td>first</td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </WrapperBox>
      </Container>
   );
};

export default MainContent;

const Container = styled.div`
   padding: 25px;
   max-height: 100%;
   overflow-y: auto;
   .content_wrapper {
      border: 1px solid ${(props) => props.theme.sectionBorderColor};
      .title {
         padding: 15px;
         font-size: ${(props) => props.theme.fs3};
         padding: 24px 16px;
      }
      .table_parent {
         table {
            font-size: ${(props) => props.theme.fs2};
            border-collapse: separate;
            table-layout: fixed;
            border-spacing: 0px;
            width: 100%;
            th {
               border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
               text-align: start;
               padding:1.2rem 0.75rem;
            }
            td {
               padding: 0.75rem;
               text-overflow: ellipsis;
               white-space: nowrap;
               overflow: hidden;
               max-width:100%;
               width:100%;
               border-right: 1px solid ${(props) => props.theme.sectionBorderColor};
               border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
               &:last-child{
                  border-right:none;
               }
            }
            .with_content{
               padding: 0rem;
               .custom_label{
                  display:none;
               }
               .custom_l{
                  
               }
            }
         }
      }
   }
   .header_v2 {
      padding-top: 0px;
   }
`;
