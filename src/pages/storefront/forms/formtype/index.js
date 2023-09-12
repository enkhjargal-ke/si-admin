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
// import Loading from 'miscs/Loading';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AiOutlineDelete } from 'react-icons/ai';
import { Tooltip, Skeleton } from 'antd';
import SelectComponent from 'components/custom/Select';
import { columns, StyledItem, selectTypes } from './SelectItems';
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
   const [ confirm, setConfirm ] = useState(false);
   const [cardlist, setCardlist] = useState([initalcard]);
   const {  watch, register, formState: { errors }, setValue, handleSubmit, reset, setError, clearErrors } = useForm({ defaultValues: initial });

   const resets = () => {
      navigate(`/webspaces/${storeid}/formtype/new`);
      setCardlist([initalcard])
      setValue('description', '')
      title.forEach((_, index)=>{
         let str = title.slice(0, index + 1)
         setTimeout(() => {
            setValue('title', str.join(''))
         }, index * 90)
      })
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

   const deleteAction = () =>{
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
         <form form="submit" onSubmit={handleSubmit(saveAction)} onKeyDown={(e) => checkKeyDown(e)}>
            {isNew && <Header className={!isNew ?`header_v2`:``} isLoading={isLoading} Icon={BsDatabaseUp} title="Форм удирдах" btntext="Хадгалах" htmlType="submit" />}
            {/* <Header isLoading={isLoading} onClick={() => setModalOpen(true)} title="Форм үүсгэх" /> */}
            {/* {!isNew && isLoading && <Loading load />} */}
            

            <div className="form_parent">
               <div className="card_sector">
                  {!isNew && loading ? <ImageCard>
                     <Skeleton.Node active />
                  </ImageCard>:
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
                                 <InputComponent item={item} onChangeContent={onChangeContent} index={index} />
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
                     <ButtonComponent loading={isLoading} onClick={() => setConfirm(true)} icon={<AiOutlineDelete />} htmlType="button" className="action_items" />
                  </Tooltip> }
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
   ${props=>props.isNew ? `` : `padding-top:30px;`}
   .header_v2{
      padding:5px 0px 34px 0px;
   }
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
         gap: 12px;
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
               // transform: scale(1);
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
   height: calc(100% + 2px);
   left: -1px;
   top: -1px;
`;

const StyledInput = styled.div`
   .input_par {
      position: relative;
      width: 100%;
      input {
         all: unset;
         width: calc(100% - 20px);
         height: 100%;
         font-weight:500;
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
            padding-top:22px;
            background-color: transparent;
            font-size:${(props) => props.theme.fs2};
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


const ImageCard = styled.div`
   .ant-skeleton {
      .ant-skeleton-image {
         width: ${cardWidth};
         height: 270px;
         height:80vh;
         border-radius: ${(props) => props.theme.halfBorderRadius};
         svg{
            display:none;
         }
      }
   }
`;