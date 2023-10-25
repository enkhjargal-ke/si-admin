import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Header from 'components/layouts/Header';
import { width } from '../formdata';
import styled from 'styled-components';
import  { Skeleton, zoomOut, fadeInUp, StyledSelectBody, StyledCard, BorderLeft, TopBorder } from "../components/Styles"
import { BsDatabaseUp } from 'react-icons/bs';
import { IoCopyOutline, IoClose } from 'react-icons/io5';
import { MdAddCircleOutline } from 'react-icons/md';
import SwitchComponent from 'components/library/Switch';
import ButtonComponent from 'components/library/Button';
import request, { useReFetch } from 'utils/request';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { coretypes } from 'utils/config/enums';
import { AiOutlineDelete } from 'react-icons/ai';
import { Tooltip } from 'antd';
import SelectComponent from 'components/custom/Select';
import { columns, StyledItem, selectTypes } from '../components/SelectItems';
import ModalComp from 'components/library/Modal';
import DeleteContent from 'components/DeleteContent';

const title = [ "Г",'а',"р","ч",'и','г', '.','.','.' ]
const initialchoice = { value: 'Сонголт 1', label:'Сонголт 1', focus:true };
const initial = { title: '', description: '' };
const initalcard = { label: '', type: 'stringInput', required: false, focus: true, choice:[initialchoice] };

const chAction = (length) => {
   return { value: `Сонголт ${length + 1}`, label:`Сонголт ${length + 1}`, focus:true }
}
// custom states = [ 'focus', delete, error, errMessage ]
const Forms = () => {
   const navigate = useNavigate();
   const { typeid, storeid } = useParams();
   const isNew = typeid === 'new'
   const [ confirm, setConfirm ] = useState({ isOpen:false });
   const [cardlist, setCardlist] = useState([initalcard]);
   const {  watch, register, formState: { errors }, setValue, handleSubmit, reset, setError, clearErrors } = useForm({ defaultValues: initial });

   const resets = () => {
      navigate(`/webspaces/${storeid}/form/formtype/new`);
      setCardlist([])
      setValue('description', '')

      title.forEach((_, index)=>{
         let str = title.slice(0, index + 1)
         setTimeout(() => {
            setValue('title', str.join(''))
         }, index * 70)
         setTimeout(() =>{
            setCardlist([initalcard])
         },100)
      })
   };

   const {
      isLoading: loading,
      // formData = {},
   } = useQuery({
      queryKey: [coretypes.ft, typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/form?id=${typeid}`,
            method: 'get',
            restype: 'elastic',
         }),
      enabled: !isNew,
      onSuccess:(result) =>{
         reset({ _id: result._id, title:result?._source?.title, description: result?._source?.description, })
         setCardlist((result?._source?.fields ?? []).map((item,index)=> index === 0 ? { ...item, focus:true } : item))
      },
   });
   

   const mainState = watch();

   useEffect(() =>{
      if(isNew){
         resets()
      }
   },[typeid])

   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.mainservice,
            url: `/form${body.url}`,
            body: body.data,
            method: body.method,
            restype: 'elastic',
         }),
      onSuccess:() => {
         resets();
         useReFetch('formtype');
      }, 
      // onSettled:() => useLoading(false) 
   });

   const saveAction = (data) => {
      const withError = cardlist.map(item=> {
         if(!item.label || item.label === ""){
            if(selectTypes.includes(item.type) || item.key || cardlist.length === 1){
               return { ...item, focus:true, error:true } // only work on selecttype && with key
            }else{
               return { ...item, delete:true, focus:false, error:false }
            }
         }else{
            return { ...item, focus:false, error:false }
         }
      }).filter(item=>!item.delete)
     
      const countErr = withError.filter(item => item.error)

      if(countErr.length > 0){
         setCardlist(withError);
         return;
      }

      const bodyData = { ...data, onlyAuth:false, status:'active', fields: withError }

      if(isNew){
         mutate({ url:'/create', method:'post', data: bodyData })
      }else{
         mutate({ url:'/full', method:'patch', data: bodyData })
      }
   };

   const rowDelete = (key) =>{
      setCardlist((prev) =>
         prev.map((item, ind) => (key !== ind ? (prev.length === 2 ? { ...item, focus: true } : item) : { ...item, closed: true }))
      );
      setTimeout(() => setCardlist((prev) => prev.filter((_, ind) => key !== ind)), 290);
   }

   const deleteAction = (type, key) =>{
      if (type === "row"){
         rowDelete(key)
         setConfirm({ isOpen:false })
         return
      }
      mutate({ url:`?id=${typeid}`, method:'delete', data:{} })
      setConfirm({ isOpen:false })
   }

   const onChange = (name, value, /* type */) => {
      // if (type === 'select') {
      //    return;
      // }
      setValue(name, value);
   };
  
   const onChangeContent = (name, value, key) => {
      if (name === 'delete') return rowDelete(key)
         
      setCardlist((prev) =>
         // prev.map((item, ind) => (key === ind ? { ...item, [name]: value, choice: selectType ? initialchoice : [] } : item))
         prev.map((item, ind) => (key === ind ? { ...item, [name]: value } : item))
         // error: value === '' ? true : false, 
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
      setCardlist((prev) => prev.map((item, ind) => ({ ...item, error:false, focus: index === ind })));
   };

   const selectOnChange = (value, index, parentIndex, type) => {
      const btype = type === "blur"
      setCardlist((prev) =>
         prev.map((item, ind) =>
            parentIndex === ind
               ? {
                    ...item,
                    choice: item.choice.map((choiceitem, inds) => {
                       if (inds === index) {
                          return btype && value === "" ? chAction(inds) : { value: value, label:value };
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

   // if (!isNew && loading) return <Header initialLoad />;

   return (
      <Container isNew={isNew}>
         <form form="submit" onSubmit={handleSubmit(saveAction)} onKeyDown={(e) => checkKeyDown(e)} className='form_container'>
            {isNew && <Header className={!isNew ?`header_v2`:``} isLoading={isLoading} Icon={BsDatabaseUp} title="Форм үүсгэх" btntext="Хадгалах" htmlType="submit" />}
            {/* <Header isLoading={isLoading} onClick={() => setModalOpen(true)} title="Форм үүсгэх" /> */}
            {/* {!isNew && isLoading && <Loading load />} */}

            <div className="form_parent">
               <div className="card_sector">
                  {!isNew && loading ? <Skeleton />:
                  <>
                     <StyledCard className="form_header">
                     <TopBorder />
                     <div className="title">
                        <StyledInput>
                           <div className={`input_par ${errors?.title?.message ? `error` : ``}`}>
                              <input
                                 { ...register('title', {
                                    required: 'Нэр ээ оруулна уу',
                                    maxLength:{
                                       value:20,
                                       message:'Үсэгний урт 20-аас ихгүй байх'
                                    },
                                    minLength:{
                                       value:3,
                                       message:'Үсэгний урт 3-аас багагүй байх'
                                    }}
                                 )}
                                 onChange={(e) => onChange(e.target.name, e.target.value)}
                                 autoFocus={!mainState?.title || mainState?.title === ''}
                                 onFocus={isNew ? e=> e.target.select() : null}
                                 value={mainState?.title}
                                 placeholder="Гарчиг"
                              />
                              <div className="line" />
                           </div>
                           <div className="error_message">{errors?.title?.message} </div>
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
                                 {  item.focus
                                    ? <InputComponent item={item} onChangeContent={onChangeContent} index={index} /> 
                                    : <div className='text'>{item.label}{item.required&&<span className='req'>*</span>}</div>
                                 }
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
                                                      onFocus={e=>e.target.select()}
                                                      value={el.value}
                                                      onChange={(e) => selectOnChange(e.target.value, ind, index)}
                                                      onBlur={(e) => selectOnChange(e.target.value, ind, index, "blur")}
                                                      placeholder="Гарчиг"
                                                   />
                                                   <div className="line" />
                                                </div>
                                             </StyledInput>

                                             {item.focus && <ButtonComponent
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
                                             </ButtonComponent>}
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
                                                      index === ind ? { ...item, choice: [ ...item.choice, chAction(item.choice?.length)] } : item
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
                                          onClick={() => item.key ? setConfirm({ isOpen:true, index:index }) : onChangeContent('delete', null, index)}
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
                  </>
                  }
               </div>
               <div className="action_parent">
                  {!isNew && <Tooltip title="Хадгалах" placement='right'>
                     <ButtonComponent icon={<BsDatabaseUp />} loading={isLoading || loading} htmlType="submit" className="action_items submit_btn" />
                  </Tooltip> }

                  <Tooltip title="Нэмэх" placement='right'>
                     <ButtonComponent onClick={() => Actions('add')} icon={<MdAddCircleOutline />} htmlType="button" className="action_items" />
                  </Tooltip>
                  
                  {!isNew &&<Tooltip title="Устгах" placement='right'>
                     <ButtonComponent loading={isLoading} onClick={() => setConfirm({ isOpen:true })} icon={<AiOutlineDelete />} htmlType="button" className="action_items" />
                  </Tooltip> }
               </div>
            </div>
         </form>
         <ModalComp title="Мэдээлэл устгах" open={confirm.isOpen} onCancel={() => setConfirm({ isOpen:false })}>
            <DeleteContent handle={()=> confirm.index || confirm.index === 0 ? deleteAction('row', confirm.index) : deleteAction()} modal={e=>setConfirm({ isOpen:e })} isLoading={isLoading} />
         </ModalComp>
      </Container>
   );
};

export default Forms;


const InputComponent = ({ item, onChangeContent, index }) =>{
   const refs = React.useRef(null) 

   useEffect(() => {
      if(item.error || item.focus){
         refs.current.focus();
      }
   }, [item.error, item.focus]);

   return(
      <StyledInput>
         <div className={`input_par ${item.focus ? `` : `blurred`} ${item.error ? `error` : ``}`}>
            <input
               name="label"
               // autoFocus={(mainState.title && item.focus) || item.error}
               value={item.label}
               onChange={(e) => onChangeContent(e.target.name, e.target.value, index)}
               placeholder="Гарчиг"
               ref={refs}
            />
            <div className="line" />
         </div>
         <div className="error_message">{((!item.label || item.label === "") && (item.key || selectTypes.includes(item.type)))?`Гарчигаа оруулна уу`:``}</div>
      </StyledInput>
   )
}

const Container = styled.div`
   display:flex;
   justify-content:center;
   ${props=>props.isNew ? `` : `padding-top:30px;`}
   .header_v2{
      padding:5px 0px 34px 0px;
   }
   .form_container{
      // width:800px;
      width:100%;
      max-width:${width}px;
   }
   .form_parent {
      display: flex;
      justify-content: center;
      gap: 15px;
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
         gap:12px;
         .action_items {
            all: unset;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50px;
            padding:4px;
            svg {
               font-size: 24px;
            }
            &:hover {
               background-color:${(props) => props.theme.inputBackground};
            }
         }
         .submit_btn{
            border:1px solid ${(props) => props.theme.sectionBorderColor};
            background-color:${(props) => props.theme.mainColor};
            padding:6px;
            border-radius:6px;
            svg{
               font-size: 26px;
               color:${(props) => props.theme.mainColor};
               color:#fff;
            }
            &:hover {
               background-color:${(props) => props.theme.mainColor};
               opacity:0.8;
            }
         }
      }
      .card_sector {
         display: flex;
         flex-direction: column;
         align-items: center;
         width:100%;
         gap: 15px;
         transition: all 0.3s ease;
         .form_header {
            .title {
               font-size: ${(props) => props.theme.xl};
            }
            .description {
               font-size: ${(props) => props.theme.fs2};
            }
            input{
               background-color:${(props) => props.theme.boxBackground};
               border-bottom:none;
            }
           
         }
         .content_card {
            transition: all 0.3s ease;
            // transform: scale(0.98);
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
               // transform: scale(1);
               box-shadow: 0 2px 1px -1px rgba(0, 0, 0, 0.2), 0 1px 1px 0 rgba(0, 0, 0, 0.141), 0 1px 3px 0 rgba(0, 0, 0, 0.122);
               &:hover {
                  border: 1px solid ${(props) => props.theme.sectionBorderColor};
               }
            }

            .header_card {
               display: flex;
               align-items: center;
               justify-content: space-between;
               .title {
                  font-size: ${(props) => props.theme.fs2};
                  // font-weight:  ${props=>props.theme.fontSemiBold};
                  width:55%;
                  margin-bottom:14px;
               }
               .action {
                  height:100%;
               }
               .req{
                  color:#d93025;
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
                     font-weight:  ${props=>props.theme.fontSemiBold};
                     user-select: none;
                     color: ${(props) => props.theme.lightTextColor};
                  }
               }
            }
         }
      }
   }
`;

const StyledInput = styled.div`
   position:relative;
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
         color:${(props) => props.theme.textColor};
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
      font-size: 12px;
      font-weight: ${props=>props.theme.fontSemiBold};
      color: #dc3c1e;
      text-align: right;
      padding-top: 5px;
      position:absolute;
      right:0;
      top:100%;
   }
`;

const StyledContent = styled(StyledItem)`
   opacity: 0.6;
   border-bottom: 1px dashed ${(props) => props.theme.sectionBorderColor};
   padding-bottom: 18px;
`;

