import React from 'react';
import { useForm } from 'react-hook-form';
import Header from 'components/layouts/Header';
import styled from 'styled-components';
import { BsDatabaseUp } from 'react-icons/bs';
import { IoCopyOutline } from 'react-icons/io5';
import SwitchComponent from 'components/library/Switch';
import ButtonComponent from 'components/library/Button';
import { AiOutlineDelete } from 'react-icons/ai';
import { Tooltip } from "antd"
import SelectComponent from 'components/custom/Select';


const Forms = () => {
   const { watch } = useForm({ defaultValues:{ title:'', desc:'' }  })

   const mainState = watch()
   
   const saveAction = () => {
      console.log('save');
   };

   console.log(mainState)

   return (
      <Container>
         <Header Icon={BsDatabaseUp} title="Форм үүсгэх" btntext="Хадгалах" onClick={saveAction} />
         {/* <Header isLoading={isLoading} onClick={() => setModalOpen(true)} title="Форм үүсгэх" /> */}
         <div className="form_parent">
            <StyledCard className="form_header">
               <TopBorder />
               <div className="title">
                  <StyledInput>
                     <input value="Party Invite" placeholder="Гарчиг" />
                  </StyledInput>
               </div>
               <div className="description">
                  <StyledInput>
                     <input value="Party Invite123" placeholder="Нэмэлт тайлбар" />
                  </StyledInput>
               </div>
            </StyledCard>

            <StyledCard className="content_card">
               <div className="header_card">
                  <div className='title'>
                     <StyledInput>
                        <input value="Party Invite" placeholder="Гарчиг" />
                     </StyledInput>
                  </div>
                  <div className='action'>
                     <SelectComponent
                        defaultValues="1"
                        value="1"
                        options={[ { children: <div className='heey'>one</div>, value:'1' } ]}
                     />
                  </div>
               </div>
               <div className='content_body'>content body</div>
               <div className='content_footer'>
                  <Tooltip title="Хуулах"><ButtonComponent icon={<IoCopyOutline />} type="default" className='action_button' /></Tooltip>
                  <Tooltip title="Устгах"><ButtonComponent icon={<AiOutlineDelete />} type="default" className='action_button' /></Tooltip>
                  <div className='required'>
                     <label htmlFor='req' className='label'>Заавал бөглөх</label>
                     <SwitchComponent id="req" />
                  </div>
               </div>
            </StyledCard>
         </div>
      </Container>
   );
};

export default Forms;

const cardWidth = `768px`

const StyledCard = styled.div`
   position: relative;
   background-color: ${(props) => props.theme.boxBackground};
   box-shadow: 0 2px 1px -1px rgba(0, 0, 0, 0.2), 0 1px 1px 0 rgba(0, 0, 0, 0.141), 0 1px 3px 0 rgba(0, 0, 0, 0.122);
   border-radius: ${(props) => props.theme.halfBorderRadius};
   padding: 30px;
   display: flex;
   flex-direction: column;
   gap: 10px;
   width: ${cardWidth};
`;

const Container = styled.div`
   .form_parent {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      .form_header {
         color: ${(props) => props.theme.textColor};
         .title {
            font-size: ${(props) => props.theme.xl};
            font-weight: 500;
         }
         .description {
            font-size: ${(props) => props.theme.fs2};
            font-weight: 500;
         }
      }
      .content_card {
         .header_card{
            display:flex;
            align-items:center;
            justify-content:space-between;
            .title {
               font-size: ${(props) => props.theme.fs3};
               font-weight: 500;
               width: calc(${cardWidth} - 50%);
            }
            .action{

            }
         }
         .content_body{
            padding:15px 0px;
         }
         .content_footer{
            border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
            padding-top:25px;
            display:flex;
            align-items:center;
            justify-content:flex-end;
            gap:14px;
            .action_button{
               border:none;
               .ant-btn-icon{
                  font-size:23px;
               }
            }
            .required{
               display:flex;
               gap:14px;
               align-items:center;
               border-left: 1px solid ${(props) => props.theme.sectionBorderColor};
               padding-left:12px;
               .label{
                  font-weight:500;
                  user-select:none;
                  color:${(props) => props.theme.lightTextColor};
               }
            }
         }
      }
   }
`;

const TopBorder = styled.div`
   border-top-left-radius: ${(props) => props.theme.halfBorderRadius};
   border-top-right-radius: ${(props) => props.theme.halfBorderRadius};
   height: 6px;
   left: -1px;
   position: absolute;
   top: -1px;
   width: calc(100% + 2px);
   background-color: ${(props) => props.theme.mainColor};
   color: rgba(255, 255, 255, 1);
`;


const StyledInput = styled.div`
   input {
      all: unset;
      width: 100%;
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      padding: 10px 5px;
      transition: all 0.3s ease;
      &:focus {
         background-color: ${(props) => props.theme.inputBackground};
         border-bottom: 2px solid ${(props) => props.theme.mainColor};
      }
   }
`

// [ stringInput, textArea, number, numberRange, point, date, dateRange, time, timeRange, dropdownSelect, dropdownSelectWithOption, radio, radioWithOption, checkbox, checkboxWithOption ]