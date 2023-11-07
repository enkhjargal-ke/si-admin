import React, { useEffect, useState } from 'react';
import { Variant } from 'components/svgs/advanced';
import { v4 as uuidv4 } from 'uuid';
import { CardTitle } from '../ProductAction';
import { MdOutlineInvertColors } from 'react-icons/md';
import { GoTrash } from 'react-icons/go';
import { AddTextButton } from './AdditionalInfo';
import { BsCardList, BsCheck2, BsPencil } from 'react-icons/bs';
import { useForm } from 'react-hook-form';
import ButtonComponent from 'components/library/Button';
import { IoAddSharp, IoCloseOutline, IoAdd } from 'react-icons/io5';
import styled from 'styled-components';
import DeleteContent from 'components/DeleteContent';
import { StyledAction } from './SelectCategory';
import { Dialog, TooltipWithTrigger, Ripple, TextInput, Switch } from 'components/custom';

const Variants = () => {
   const [variants, setVariants] = useState([]);
   const [action, setAction] = useState({ isOpen: false, type: 'add', data: {} });

   const deleteAction = () => {
      setVariants(prev=> prev.filter(item=>item._id !== action.data?._id))
      setAction({ isOpen: false, type: 'add' })
   };

   return (
      <StyledVariant>
         {!variants.at(0) ? (
            <div className="default_paremt">
               <div className="maininfo">
                  <div className="title">Бүтээгдэхүүний сонголт</div>
                  <div className="description">
                     Хэрэв таны бүтээгдэхүүн өөр өөр төрөлийн хэмжээ, өнгө болон материалтай бол энд дарж нэмнэ үү
                  </div>
                  <div className="button">
                     <ButtonComponent onClick={() => setAction({ isOpen: true, type: 'add' })}>
                        <IoAddSharp /> Сонголт нэмэх
                     </ButtonComponent>
                  </div>
               </div>
               <div className="icons">
                  <Variant />
               </div>
            </div>
         ) : (
            <div className="exist_parent">
               <CardTitle>
                  <span>Бүтээгдэхүүний сонголт</span>
               </CardTitle>
               {variants.map((el, ind) => {
                  return (
                     <div key={ind} className="item">
                        <div onClick={() => setAction({ isOpen: true, type: 'edit', data: el })} className="name one_line">{el.name}</div>
                        <div onClick={() => setAction({ isOpen: true, type: 'edit', data: el })} className="choices one_line">
                           {el.choices?.map((item, ind) => (
                              <div key={ind} className="choice_item">
                                 {el.type === 'color' && <Color colorCode={item.colorCode} />}
                                 {item.name}{el.choices.length - 1 === ind ? `` : `,`}
                              </div>
                           ))}
                        </div>
                        <div className="action_buttons">
                           <div onClick={() => setAction({ isOpen: true, type: 'edit', data: el })} className="btn">
                              <BsPencil />
                           </div>
                           <div onClick={() => setAction({ isOpen: true, type: 'delete', data: el })} className="btn">
                              <GoTrash />
                           </div>
                        </div>
                     </div>
                  );
               })}
               <AddTextButton onClick={() => setAction({ isOpen: true, type: 'add' })}>
                  <IoAdd /> Бүтээгдэхүүний сонголт нэмэх
               </AddTextButton>
               <div className='action_show'>
                  <Switch label="Бүтээгдэхүүний сонголтын дэлгэрэнгүй" />
               </div>
            </div>
         )}
         {/* {action.isOpen <DeleteContent modal={e=>setAction({isOpen:e})} handle={deleteAction} /> */}
         <Dialog open={action.isOpen} onCancel={(e) => setAction({ isOpen: e })} width={600}>
            {action.type === 'delete' ? (
               <DeleteContent modal={(e) => setAction({ isOpen: e })} handle={deleteAction} />
            ) : (
               <VariantAction select={action} setVariants={setVariants} setAction={setAction} />
            )}
         </Dialog>
      </StyledVariant>
   );
};

export default Variants;

const Color = styled.span`
   width: 17px;
   height: 17px;
   border-radius: 50%;
   background-color: ${(props) => props.colorCode??"#000"};
`;

const StyledVariant = styled.div`
   .exist_parent {
      .action_show{
         border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
         padding: 25px 25px;
      }
      .item {
         position:relative;
         padding: 0px 25px;
         height:55px;
         display: grid;
         align-items: center;
         grid-template-columns: 25% 1fr;
         color: ${(props) => props.theme.lightTextColor};
         font-size: ${(props) => props.theme.fs3};
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         cursor: pointer;
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
            .action_buttons{
               display:flex;
            }
         }
         .action_buttons {
            display: none;
            align-items: center;
            position:absolute;
            right:25px;
            top:50%;
            transform:translate(0%, -50%);
            z-index:2;
            gap:12px;
            .btn {
               height: 30px;
               width: 30px;
               background-color: ${(props) => props.theme.boxBackground};
               display: grid;
               place-items: center;
               border-radius: 50px;
               border: 1px solid ${(props) => props.theme.borderColor};
               svg {
                  font-size:13px;
                  color: ${(props) => props.theme.mainColor};
               }
               &:hover{
                  background-color: ${(props) => props.theme.inputBackground};
               }
            }
         }
         .choices {
            height:100%;
            display: flex;
            gap: 11px;
            .choice_item {
               display: flex;
               align-items: center;
               gap: 3px;
            }
         }
      }
   }
   .default_paremt {
      padding: 25px;
      display: grid;
      grid-template-columns: 73% 1fr;
      .icons {
         display: grid;
         place-items: center;
      }
      .maininfo {
         display: flex;
         flex-direction: column;
         .title {
            font-size: ${(props) => props.theme.fs5};
            font-weight: ${(props) => props.theme.fontBold};
            margin-bottom: 8px;
         }
         .description {
            font-size: ${(props) => props.theme.fs3};
            color: ${(props) => props.theme.lightTextColor};
            line-height: 20px;
         }
         .button {
            margin-top: auto;
            button {
               display: flex;
               align-items: center;
               gap: 6px;
               svg {
                  font-size: 17px;
               }
            }
         }
      }
   }
`;

const initial = { name: '', choicesname: '', colorCode: '#000000' };

const VariantAction = ({ setVariants, setAction, select }) => {
   const [tab, setTab] = useState('list');
   const [choices, setChoices] = useState([]);
   const {
      setValue,
      watch,
      setError,
      clearErrors,
      handleSubmit,
      register,
      reset,
      formState: { errors },
   } = useForm({ defaultValues: initial });

   const variant = watch();

   useEffect(() => {
      if (select.type !== 'add') {
         setTab(select.data?.type ?? 'list');
         reset({ name: select.data?.name, _id: select.data?._id });
         setChoices(select.data?.choices ?? []);
      }
   }, [select.isOpen]);

   const addChoice = () => {
      clearErrors();
      const find = choices.find((item) => item.name === variant.choicesname);
      if (find) {
         setError('choicesname', { message: 'Нэр давхцаж байна' });
         return;
      }
      setChoices((prev) => [...prev, { name: variant.choicesname, colorCode: variant.colorCode ?? '#000000' }]);
      setValue('choicesname', '');
   };

   const onSubmit = (data) => {
      if (!choices.at(1)) {
         setError('choicesname', { message: 'Сонголт багадаа 2 - ийг оруулна уу' });
         return;
      }
      setAction({ isOpen: false });

      const updated = { ...data, _id: uuidv4(), type: tab, choices: choices };

      if (select.type !== 'add') {
         setVariants((prev) => prev.map((item) => (item._id === data._id ? updated : item)));
         return;
      }
      setVariants((prev) => [...prev, updated]);
      // setAction({ isOpen: false });
   };

   return (
      <StyledVariantAction onSubmit={handleSubmit(onSubmit)}>
         <div className="row">
            <TextInput
               {...register('name', { required: 'Утга оруулна уу' })}
               error={errors.name}
               onChange={setValue}
               sizes="lg"
               onlyInp
               autoFocus={!variant?.name}
               label="Бүтээгдэхүүний төрөл"
               placeholder="Жин, Хэмжээ.., гэх мэт"
               tooltip="Бүтээгдэхүүний төрөлөө нэрлэнэ, Жин, Хэмжээ.., гэх мэт"
            />
            <div className="tabs">
               <div onClick={() => setTab('list')} className={`tab ${tab === 'list' ? `active_tab` : ``}`}>
                  <BsCardList /> Жагсаалт <Ripple />
               </div>
               <div onClick={() => setTab('color')} className={`tab ${tab === 'color' ? `active_tab` : ``}`}>
                  <MdOutlineInvertColors /> Өнгө <Ripple />
               </div>
            </div>
         </div>

         <div className="addition">
            <div className="label">
               Бүтээгдэхүүний төрөлд сонголтууд нэмэх
               <TooltipWithTrigger content="Бүтээгдэхүүний төрөлийн сонголтуудаа оруулна, грамм, кг, мг.., гэх мэт" />
            </div>

            {choices.map((item, index) => {
               return (
                  <div key={index} className="item">
                     <span className="index">{index + 1}.</span>
                     <div className="value_parent withtext">
                        {tab === 'color' && (
                           <input
                              className="color_inp"
                              value={item.colorCode ?? '#000000'}
                              // autoFocus={!!variant?.name}
                              onChange={(e) =>
                                 setChoices((prev) =>
                                    prev.map((el) => ({ ...el, colorCode: el.name === item.name ? e.target.value : el.colorCode }))
                                 )
                              }
                              type="color"
                           />
                        )}
                        <span className="values">{item.name}</span>
                     </div>
                     <StyledAction className="styled_btn">
                        <button
                           type="button"
                           onClick={() => setChoices((prev) => prev.filter((el) => el.name !== item.name))}
                           className="actions"
                        >
                           <IoCloseOutline /> <Ripple />
                        </button>
                     </StyledAction>
                  </div>
               );
            })}

            <div className="item">
               <span className="index">{choices.length + 1}.</span>
               <div className="value_parent">
                  {tab === 'color' && (
                     <input
                        className="color_inp"
                        value={variant.colorCode}
                        onChange={(e) => setValue('colorCode', e.target.value)}
                        type="color"
                     />
                  )}
                  <TextInput
                     {...register('choicesname', { required: false })}
                     error={errors.choicesname}
                     onChange={setValue}
                     onlyInp
                     placeholder="грамм, кг, мг.., гэх мэт"
                     className="values"
                     sizes="sm"
                  />
               </div>

               <StyledAction className="styled_btn">
                  <button type="button" disabled={!variant.choicesname} onClick={addChoice} className="actions v2">
                     <BsCheck2 /> <Ripple />
                  </button>
               </StyledAction>
            </div>
         </div>
         <div className="button_par">
            <ButtonComponent htmlType="submit">Хадгалах</ButtonComponent>
         </div>
      </StyledVariantAction>
   );
};

const StyledVariantAction = styled.form`
   .button_par {
      display: flex;
      justify-content: flex-end;
   }
   .addition {
      margin-bottom: 35px;
      .label {
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         margin-bottom: 10px;
         display:flex;
         align-items:center;
         gap 10px;
      }
      .item {
         display: flex;
         align-items: center;
         gap: 22px;
         padding:5px 0px;
         .value_parent {
            flex-grow: 1;
            display:flex;
            align-items: center;
            gap:14px;
            .values{
               flex-grow:1;
            }
            .color_inp {
               cursor: pointer;
               height: 20px;
               width: 20px;
               border: none;
               outline: none;
               padding: 0;
               -webkit-appearance: none;
               background-color:transparent;
            }
            .color_inp::-webkit-color-swatch-wrapper {
               padding: 0;
            }
            .color_inp::-webkit-color-swatch {
               border: none;
               border-radius: 50%;
            }
         }
         .withtext{
            font-size: ${(props) => props.theme.fs3};
         }
         .index {
            width:22px;
            font-size: ${(props) => props.theme.fs5};
            font-weight: ${(props) => props.theme.fontSemiBold};
            color: ${(props) => props.theme.lightTextColor};
            opacity: 0.6;
         }
         .styled_btn {
            display: flex;
            gap: 14px;
         }
      }
   }
   .row {
      display: grid;
      grid-template-columns: 1fr 230px;
      grid-gap: 25px;
      margin-bottom: 40px;
      .tabs {
         display: grid;
         grid-template-columns: 50% 50%;
         border-radius: ${(props) => props.theme.halfBorderRadius};
         border: 1px solid ${(props) => props.theme.borderColor};
         height: 40px;
         margin-top: auto;
         .tab {
            position: relative;
            overflow: hidden;
            cursor: pointer;
            border-radius: ${(props) => props.theme.halfBorderRadius};
            padding: 5px 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            color: ${(props) => props.theme.lightTextColor};
            svg {
               font-size: 19px;
            }
         }
         .active_tab {
            border: 1px solid ${(props) => props.theme.mainColor};
            svg {
               color: ${(props) => props.theme.mainColor};
            }
         }
      }
   }
`;
