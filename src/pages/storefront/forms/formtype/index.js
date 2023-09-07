import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Header from 'components/layouts/Header';
import styled from 'styled-components';
import { BsDatabaseUp } from 'react-icons/bs';
import { IoCopyOutline } from 'react-icons/io5';
import { MdAddCircleOutline } from 'react-icons/md';
import SwitchComponent from 'components/library/Switch';
import ButtonComponent from 'components/library/Button';
import { AiOutlineDelete } from 'react-icons/ai';
import { Tooltip } from 'antd';
import SelectComponent from 'components/custom/Select';
import { columns } from './SelectItems';

const initial = { title: '', description: '' };
const initalcard = { label: '', type: 'stringInput', required: false };

const Forms = () => {
   const {
      watch,
      register,
      formState: { errors },
      setValue,
      handleSubmit,
   } = useForm({ defaultValues: initial });
   const mainState = watch();

   const [cardlist, setCardlist] = useState([initalcard]);

   const saveAction = (data) => {
      console.log(data, 'save');
      console.log(initalcard, 'initalcard');
   };

   // console.log(mainState)

   const onChange = (name, value, type) => {
      if (type === 'select') {
         return;
      }
      setValue(name, value);
      // console.log(data, "------->")
   };

   const onChangeContent = (name, value, key) => {
      if(name === "delete"){
         setCardlist((prev) => prev.filter((_, ind) => key !== ind));
         return
      }
  
      setCardlist((prev) => prev.map((item, ind) => (key === ind ? { ...item, [name]: value } : item)));
   };

   return (
      <Container>
         <form form="submit" onSubmit={handleSubmit(saveAction)}>
            <Header Icon={BsDatabaseUp} title="Форм үүсгэх" btntext="Хадгалах" htmlType="submit" />
            {/* <Header isLoading={isLoading} onClick={() => setModalOpen(true)} title="Форм үүсгэх" /> */}
            <div className="form_parent">
               <div className="card_sector">
                  <StyledCard className="form_header">
                     <TopBorder />
                     <div className="title">
                        <StyledInput>
                           <div className={`input_par ${errors.title?.message ? `error` : ``}`}>
                              <input
                                 {...register('title', { required: 'Нэр оруулна уу' })}
                                 onChange={(e) => onChange(e.target.name, e.target.value)}
                                 value={mainState.title}
                                 placeholder="Гарчиг"
                              />
                              <div className="line" />
                           </div>
                           <div className="error_message">{errors.title?.message}</div>
                        </StyledInput>
                     </div>
                     <div className="description">
                        <StyledInput>
                           <div className="input_par">
                              <input
                                 {...register('description', { required: false })}
                                 value={mainState.description}
                                 onChange={(e) => onChange(e.target.name, e.target.value)}
                                 placeholder="Нэмэлт тайлбар"
                              />
                              <div className="line" />
                           </div>
                        </StyledInput>
                     </div>
                  </StyledCard>
                  {cardlist.map((item, index) => {
                     return (
                        <StyledCard key={index} className="content_card">
                           <div className="header_card">
                              <div className="title">
                                 <StyledInput>
                                    <div className="input_par">
                                       <input
                                          name="label"
                                          value={item.label}
                                          onChange={(e) => onChangeContent(e.target.name, e.target.value, index)}
                                          placeholder="Гарчиг"
                                       />
                                       <div className="line" />
                                    </div>
                                 </StyledInput>
                              </div>
                              <div className="action">
                                 <SelectComponent
                                    onValueChange={(value) => onChangeContent('type', value, index)}
                                    isGroup
                                    defaultValues={item.type}
                                    value={item.type}
                                    options={columns}
                                 />
                              </div>
                           </div>
                           <div className="content_body">{columns.find((el) => el.value === item.type)?.Component('pass')}</div>
                           <div className="content_footer">
                              <Tooltip title="Хуулах">
                                 <ButtonComponent onClick={()=>setCardlist((prev) => [...prev, item])} icon={<IoCopyOutline />} type="default" className="action_button" />
                              </Tooltip>
                              {(index !== 0 || cardlist.length !== 1) && (
                                 <Tooltip title="Устгах">
                                    <ButtonComponent onClick={()=>onChangeContent('delete', null, index)} icon={<AiOutlineDelete />} type="default" className="action_button" />
                                 </Tooltip>
                              )}

                              <div className="required">
                                 <label htmlFor="req" className="label">
                                    Заавал бөглөх
                                 </label>
                                 <SwitchComponent
                                    checked={item.checked}
                                    onChange={(checked) => onChangeContent('required', checked, index)}
                                    id="req"
                                 />
                              </div>
                           </div>
                        </StyledCard>
                     );
                  })}
               </div>
               <div className='action_parent'>
                  <button onClick={()=>setCardlist((prev) => [...prev, initalcard])} type='button' className='action_items'><MdAddCircleOutline /></button>
               </div>
            </div>
         </form>
      </Container>
   );
};

export default Forms;

const cardWidth = `768px`;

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
   .form_parent{
      display:flex;
      justify-content:center;
      gap:10px;
      .action_parent{
         background-color: ${(props) => props.theme.boxBackground};
         box-shadow: 0 2px 1px -1px rgba(0,0,0,0.2), 0 1px 1px 0 rgba(0,0,0,0.141), 0 1px 3px 0 rgba(0,0,0,0.122);
         padding:10px;
         border-radius:8px;
         height:100%;
         position:sticky;
         top:50px;
         .action_items{
            all:unset;
            cursor:pointer;
            display:flex;
            align-items:center;
            justify-content:center;
            border-radius:50px;
            svg{
               font-size:30px;
            }
            &:hover{
               opacity:0.8;
            }
         }
      }
      .card_sector {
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
            .header_card {
               display: flex;
               align-items: center;
               justify-content: space-between;
               .title {
                  font-size: ${(props) => props.theme.fs3};
                  font-weight: 500;
                  width: calc(${cardWidth} - 50%);
               }
               .action {
               }
            }
            .content_body {
               padding: 15px 0px;
            }
            .content_footer {
               border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
               padding-top: 25px;
               display: flex;
               align-items: center;
               justify-content: flex-end;
               gap: 14px;
               .action_button {
                  border: none;
                  .ant-btn-icon {
                     font-size: 23px;
                  }
               }
               .required {
                  display: flex;
                  gap: 14px;
                  align-items: center;
                  border-left: 1px solid ${(props) => props.theme.sectionBorderColor};
                  padding-left: 12px;
                  .label {
                     font-weight: 500;
                     user-select: none;
                     color: ${(props) => props.theme.lightTextColor};
                  }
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
   .input_par {
      position: relative;
      width: 100%;
      input {
         all: unset;
         width: calc(100% - 20px);
         height: 100%;
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         padding: 10px 10px;
         transition: all 0.3s ease;
         background-color: ${(props) => props.theme.inputBackground};
         &:focus {
            background-color: ${(props) => props.theme.inputBackground};
            // border-bottom: 2px solid ${(props) => props.theme.mainColor};
         }
         &::placeholder {
            color: ${(props) => props.theme.sectionBorderColor};
         }
      }
      .line {
         position: absolute;
         background-color: ${(props) => props.theme.mainColor};
         left: 50%;
         bottom: 0;
         height: 2px;
         width: 0%;
         transition: all 0.2s ease;
      }
      input:focus ~ .line {
         left: 0;
         width: 100%;
      }
   }
   .error {
      .line {
         left: 0;
         width: 100%;
         background-color: #dc3c1e;
      }
   }
   .error_message {
      font-size: 13px;
      color: #dc3c1e;
      text-align: right;
      padding-top: 5px;
      height: 12px;
   }
`;
