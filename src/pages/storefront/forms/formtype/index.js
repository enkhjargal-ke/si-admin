import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Header from 'components/layouts/Header';
import styled, { keyframes } from 'styled-components';
import { BsDatabaseUp } from 'react-icons/bs';
import { IoCopyOutline, IoClose } from 'react-icons/io5';
import { MdAddCircleOutline } from 'react-icons/md';
import SwitchComponent from 'components/library/Switch';
import ButtonComponent from 'components/library/Button';
import request, { useReFetch } from 'miscs/request';
import Loading from 'miscs/Loading';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AiOutlineDelete } from 'react-icons/ai';
import { useLoad } from 'contexts/theme';
import { Tooltip } from 'antd';
import SelectComponent from 'components/custom/Select';
import { columns, StyledItem } from './SelectItems';
import ModalComp from 'components/library/Modal';
import DeleteContent from 'components/DeleteContent';

const initialchoice = { value: '', label:'', focus:true };
const initial = { title: '', description: '' };
const initalcard = { label: '', type: 'stringInput', required: false, focus: true, choice:[initialchoice] };

const Forms = () => {
   const navigate = useNavigate();
   const { typeid, storeid } = useParams();
   const isNew = typeid === 'new'
   const [confirm, setConfirm] = useState(false);
   const { useLoading } = useLoad();
   const [cardlist, setCardlist] = useState([initalcard]);
   const {  watch, register, formState: { errors }, setValue, handleSubmit, reset, setError, clearErrors } = useForm({ defaultValues: initial });

   const resets = () => {
      navigate(`/webspaces/${storeid}/formtype/new`);
      reset(initial)
      setCardlist([initalcard])
   };

   const {
      isLoading: loading,
      // formData = {},
   } = useQuery({
      queryKey: ['formtype', typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/form?id=${typeid}`,
            method: 'get',
            restype: 'elastic',
         }),
      enabled: !isNew,
      onSuccess:(result) =>{
         reset({ _id: result._id, title:result?._source?.title, description: result?._source?.description, })
         setCardlist(result?._source?.fields?.map((item,index)=> index === 0 ? { ...item, focus:true } : item))
      },
   });

   useEffect(() =>{
      if(isNew) return resets()
   },[typeid])

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/form${body.url}`,
            body: body.data,
            method: body.method,
            restype: 'elastic',
         }),
      onSuccess:() => {
         resets();
         useReFetch('formtype');
      }, 
      onSettled:() => useLoading(false) 
   });

   const mainState = watch();

   const saveAction = (data) => {
      useLoading(true);
      if(isNew){
         mutate({ url:'/create', method:'post', data:{ ...data, onlyAuth:false, status:'active', fields: cardlist } })
      }else{
         mutate({ url:'', method:'patch', data:{ ...data, onlyAuth:false, status:'active', fields: cardlist } })
      }
   };

   const deleteAction = () =>{
      useLoading(true);
      mutate({ url:`?id=${typeid}`, method:'delete', data:{} })
      setConfirm(false)
   }

   const onChange = (name, value, /* type */) => {
      // if (type === 'select') {
      //    return;
      // }
      setValue(name, value);
   };

   const onChangeContent = (name, value, key) => {
      // const selectType = columns.find((el) => el.value === value)?.group === 'select';
      if (name === 'delete') {
         setCardlist((prev) =>
            prev.map((item, ind) => (key !== ind ? (prev.length === 2 ? { ...item, focus: true } : item) : { ...item, closed: true }))
         );
         setTimeout(() => setCardlist((prev) => prev.filter((_, ind) => key !== ind)), 290);
         return;
      }

      setCardlist((prev) =>
         // prev.map((item, ind) => (key === ind ? { ...item, [name]: value, choice: selectType ? initialchoice : [] } : item))
         prev.map((item, ind) => (key === ind ? { ...item, [name]: value } : item))
      );
   };

   const Actions = (type, data) => {
      if (!mainState.title || mainState.title === '') {
         setError('title', { message: 'Гарчиг оруулна уу' }, { shouldFocus: true });
         return;
      }
      clearErrors();
      setCardlist((prev) => [...prev.map((item) => ({ ...item, focus: false })), type === 'add' ? initalcard : data]);
   };

   const onFocusCard = (index) => {
      setCardlist((prev) => prev.map((item, ind) => ({ ...item, focus: index === ind })));
   };

   const selectOnChange = (value, index, parentIndex) => {
      setCardlist((prev) =>
         prev.map((item, ind) =>
            parentIndex === ind
               ? {
                    ...item,
                    choice: item.choice.map((choiceitem, inds) => {
                       if (inds === index) {
                          return { value: value, label:value };
                       } else {
                          return choiceitem;
                       }
                    }),
                 }
               : item
         )
      );
   };

   const checkKeyDown = (e) => {
      if (e.key === 'Enter') e.preventDefault();
   };

   // if (typeid !== 'new' && loading) return <Loading load inside />;

   return (
      <Container>
         <form form="submit" onSubmit={handleSubmit(saveAction)} onKeyDown={(e) => checkKeyDown(e)}>
            <Header isLoading={isLoading} Icon={BsDatabaseUp} title="Форм удирдах" btntext="Хадгалах" htmlType="submit" />
            {/* <Header isLoading={isLoading} onClick={() => setModalOpen(true)} title="Форм үүсгэх" /> */}
            {typeid !== 'new' && loading && <Loading load inside />}
            <div className="form_parent">
               <div className="card_sector">
                  <StyledCard className="form_header">
                     <TopBorder />
                     <div className="title">
                        <StyledInput>
                           <div className={`input_par ${errors?.title?.message ? `error` : ``}`}>
                              <input
                                 { ...register('title', {
                                    required: 'Нэр ээ оруулна уу',
                                    maxLength:{
                                       value:15,
                                       message:'Үсэгний урт 15-аас ихгүй байх'
                                    },
                                    minLength:{
                                       value:3,
                                       message:'Үсэгний урт 3-аас багагүй байх'
                                    }}
                                 )}
                                 onChange={(e) => onChange(e.target.name, e.target.value)}
                                 autoFocus={!mainState?.title}
                                 value={mainState?.title}
                                 placeholder="Гарчиг"
                              />
                              <div className="line" />
                           </div>
                           <div className="error_message">{errors?.title?.message}</div>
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
                     const findedCol = columns.find((el) => el.value === item.type);
                     const isFocus = item.focus && cardlist.length > 1;
                     return (
                        // <QueueAnimate key={index}>
                        <StyledCard
                           onFocusCapture={() => onFocusCard(index)}
                           onClick={() => (item.focus ? false : onFocusCard(index))}
                           key={index}
                           data-state={item.closed ? 'closed' : 'open'}
                           data-focused={item.focus ? 'true' : 'false'}
                           className="content_card"
                        >
                           <div className="header_card">
                              <div className="title">
                                 <StyledInput>
                                    <div className={`input_par ${item.focus ? `` : `blurred`} `}>
                                       <input
                                          name="label"
                                          autoFocus={mainState.title && item.focus}
                                          value={item.label}
                                          onChange={(e) => onChangeContent(e.target.name, e.target.value, index)}
                                          placeholder="Гарчиг"
                                       />
                                       <div className="line" />
                                    </div>
                                 </StyledInput>
                              </div>
                              <div className="action">
                                 {item.focus && (
                                    <SelectComponent
                                       onValueChange={(value) => onChangeContent('type', value, index)}
                                       isGroup
                                       defaultValues={item.type}
                                       value={item.type}
                                       disabled={!!item.key}
                                       options={columns}
                                    />
                                 )}
                              </div>
                           </div>
                           <div className="content_body">
                              {findedCol.group === 'select' ? (
                                 <StyledSelectBody>
                                    {item.choice.map((el, ind) => {
                                       return (
                                          <div className="choice_items" key={ind}>
                                             <div className="tag_svg">{findedCol?.icon}</div>
                                             <StyledInput className="styled_input">
                                                <div className={`input_par ${item.focus ? `` : `blurred`} `}>
                                                   <input
                                                      name="value"
                                                      autoFocus={item.focus && el.focus}
                                                      value={el.value}
                                                      onChange={(e) => selectOnChange(e.target.value, ind, index)}
                                                      placeholder="Гарчиг"
                                                   />
                                                   <div className="line" />
                                                </div>
                                             </StyledInput>

                                             <ButtonComponent
                                                disabled={item.choice?.length < 2}
                                                onClick={() =>
                                                   setCardlist((prev) =>
                                                      prev.map((item, inds) =>
                                                         inds === index ? { ...item, choice: item.choice.filter((_, keys)=> keys !== ind) } : item
                                                      )
                                                   )
                                                }
                                                className={`close_button ${item.choice?.length < 2 ? `hide` : ``}`}
                                                type="default"
                                             >
                                                <IoClose />
                                             </ButtonComponent>
                                          </div>
                                       );
                                    })}
                                    {item.focus && (
                                       <div className="choice_items last_one">
                                          <div className="tag_svg">{findedCol?.icon}</div>
                                          <ButtonComponent
                                             onClick={() =>
                                                setCardlist((prev) =>
                                                   prev.map((item, ind) =>
                                                      index === ind ? { ...item, choice: [ ...item.choice, initialchoice] } : item
                                                   )
                                                )
                                             }
                                             type="link"
                                          >
                                             Сонголт нэмэх
                                          </ButtonComponent>
                                       </div>
                                    )}
                                 </StyledSelectBody>
                              ) : (
                                 <StyledContent>
                                    {/* {findedCol?.icon} */}
                                    <span className="text one_line">{findedCol.label}</span>
                                 </StyledContent>
                              )}
                           </div>
                           {item.focus && (
                              <div className="content_footer">
                                 <Tooltip title="Хуулах">
                                    <ButtonComponent
                                       onClick={() => Actions('copy', item)}
                                       icon={<IoCopyOutline />}
                                       type="default"
                                       className="action_button"
                                    />
                                 </Tooltip>
                                 {(index !== 0 || cardlist.length > 1) && (
                                    <Tooltip title="Устгах">
                                       <ButtonComponent
                                          onClick={() => onChangeContent('delete', null, index)}
                                          icon={<AiOutlineDelete />}
                                          type="default"
                                          className="action_button"
                                       />
                                    </Tooltip>
                                 )}
                                 <div className="required">
                                    <label htmlFor="req" className="label">
                                       Заавал бөглөх
                                    </label>
                                    <SwitchComponent
                                       checked={item.required}
                                       onChange={(checked) => onChangeContent('required', checked, index)}
                                       id="req"
                                    />
                                 </div>
                              </div>
                           )}
                           {isFocus && <BorderLeft />}
                        </StyledCard>
                        // </QueueAnimate>
                     );
                  })}
               </div>
               <div className="action_parent">
                  <ButtonComponent onClick={() => Actions('add')} type="button" className="action_items">
                     <MdAddCircleOutline />
                  </ButtonComponent>
                  {!isNew && <ButtonComponent onClick={() => setConfirm(true)} type="button" className="action_items">
                     <AiOutlineDelete />
                  </ButtonComponent>}
               </div>
            </div>
         </form>
         <ModalComp title="Мэдээлэл устгах" open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent handle={deleteAction} modal={setConfirm} isLoading={isLoading} />
         </ModalComp>
      </Container>
   );
};

export default Forms;

const cardWidth = `768px`;

const zoomOut = keyframes`
   0% { transform:scale(1); opacity:1; }
   100% { transform:scale(0.9); opacity:0; }
`;
const fadeInUp = keyframes`
   0% { transform:translateY(25px); opacity:0; }
   100% { transform:translateY(0px); opacity:1; }
`;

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
      justify-content: center;
      gap: 10px;
      margin-bottom: 50px;
      .action_parent {
         background-color: ${(props) => props.theme.boxBackground};
         box-shadow: 0 2px 1px -1px rgba(0, 0, 0, 0.2), 0 1px 1px 0 rgba(0, 0, 0, 0.141), 0 1px 3px 0 rgba(0, 0, 0, 0.122);
         padding: 10px;
         border-radius: 8px;
         height: 100%;
         position: sticky;
         top: 50px;
         display:flex;
         flex-direction:column;
         gap:15px;
         .action_items {
            all: unset;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50px;
            svg {
               font-size: 30px;
            }
            &:hover {
               opacity: 0.8;
            }
         }
      }
      .card_sector {
         display: flex;
         flex-direction: column;
         align-items: center;
         gap: 12px;
         transition: all 0.3s ease;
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
            transition: all 0.3s ease;
            transform: scale(0.97);
            border: 1px solid transparent;
            &[data-state='closed'] {
               animation: ${zoomOut} 0.3s ease;
            }
            &[data-state='open'] {
               animation: ${fadeInUp} 0.4s ease;
            }
            &:hover {
               border: 1px solid ${(props) => props.theme.mainColor};
            }

            &[data-focused='true'] {
               transform: scale(1);
               &:hover {
                  border: 1px solid transparent;
               }
            }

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
   top: -1px;
   position: absolute;
   width: calc(100% + 1px);
   color: rgba(255, 255, 255, 1);
   background-color: ${(props) => props.theme.mainColor};
`;

const BorderLeft = styled(TopBorder)`
   border-radius: 0;
   border-top-left-radius: ${(props) => props.theme.halfBorderRadius};
   border-bottom-left-radius: ${(props) => props.theme.halfBorderRadius};
   width: 6px;
   height: calc(100% - 1px);
   left: 0px;
   top: 1px;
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
   .blurred {
      input {
         background-color: transparent;
         border:none;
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

const StyledContent = styled(StyledItem)`
   opacity: 0.6;
   border-bottom: 1px dashed ${(props) => props.theme.sectionBorderColor};
   padding-bottom: 18px;
`;

const StyledSelectBody = styled.div`
   padding-bottom: 24px;
   
   .choice_items {
      animation: ${fadeInUp} 0.4s ease;
      display: flex;
      align-items: center;
      gap: 14px;
      // padding: 12px 0px;
      svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 25px;
      }
      .ant-btn {
         padding: 0px;
         font-weight: 500;
      }
      .close_button {
         all:unset;
         cursor: pointer;
         display: flex;
         align-items: center;
         justify-content: center;
         border: 1px solid transparent;
         border-radius: 50px;
         height:100%;
         margin-top:10px;
         &:hover {
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
      }
      .hide {
         opacity: 0;
      }
      .tag_svg {
         height:100%;
         display:flex;
         align-items:center;
         padding-top:10px;
         svg {
            opacity: 0.5;
         }
      }
      .styled_input {
         width: 100%;
         input {
            padding-top:20px;
            background-color: transparent;
         }
      }
   }
   .last_one{
      padding-top:18px;  
      .tag_svg {
         padding-top:0px;
      }
   }
`;
