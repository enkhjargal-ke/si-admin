import React, { useState } from 'react';
import { Variant } from 'components/svgs/advanced';
import { MdOutlineInvertColors } from 'react-icons/md';
import { BsCardList, BsCheck2 } from 'react-icons/bs';
import { useForm } from 'react-hook-form';
import Ripple from 'components/custom/utils/Ripple';
import TextInputCustom from 'components/custom/TextInput';
import ButtonComponent from 'components/library/Button';
import TooltipWithTrigger from 'components/custom/Tooltip';
import { IoAddSharp, IoCloseOutline } from 'react-icons/io5';
import styled from 'styled-components';
import { StyledAction } from './SelectCategory';
import DialogCustom from 'components/custom/Dialog';

const Variants = () => {
   const [action, setAction] = useState({ isOpen: false });

   return (
      <StyledVariant>
         <div className="default_paremt">
            <div className="maininfo">
               <div className="title">Бүтээгдэхүүний сонголт</div>
               <div className="description">
                  Хэрэв таны бүтээгдэхүүн өөр өөр төрөлийн хэмжээ, өнгө болон материалтай бол энд дарж нэмнэ үү
               </div>
               <div className="button">
                  <ButtonComponent onClick={() => setAction({ isOpen: true })}>
                     <IoAddSharp /> Сонголт нэмэх
                  </ButtonComponent>
               </div>
            </div>
            <div className="icons">
               <Variant />
            </div>
         </div>

         <DialogCustom open={action.isOpen} onCancel={(e) => setAction({ isOpen: e })} width={600}>
            <VariantAction />
         </DialogCustom>
      </StyledVariant>
   );
};

export default Variants;

const initial = { name: '', choicesname: '', colorCode: '#000000' };

const VariantAction = () => {
   const [tab, setTab] = useState('list');
   const [choices, setChoices] = useState([]);
   const {
      setValue,
      watch,
      setError,
      clearErrors,
      register,
      formState: { errors },
   } = useForm({ defaultValues: initial });

   const variant = watch();

   const addChoice = () => {
      clearErrors();
      const find = choices.find((item) => item.name === variant.choicesname);
      if (find) {
         setError('choicesname', { message: 'Нэр давхцаж байна' });
         return;
      }
      setChoices((prev) => [...prev, { name: variant.choicesname, colorCode: variant.colorCode }]);
      setValue('choicesname', '');
   };

   return (
      <StyledVariantAction>
         <div className="row">
            <TextInputCustom
               {...register('name', { required: 'Утга оруулна уу' })}
               error={errors.name}
               onChange={setValue}
               sizes="lg"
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
                        <button onClick={() => setChoices((prev) => prev.filter((el) => el.name !== item.name))} className="actions">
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
                  <TextInputCustom
                     {...register('choicesname', { required: 'Утга оруулна уу' })}
                     error={errors.choicesname}
                     onChange={setValue}
                     placeholder="грамм, кг, мг.., гэх мэт"
                     className="values"
                     // sizes="lg"
                     // label="Бүтээгдэхүүний төрөлд сонголтууд оруулах"
                     // tooltip="Бүтээгдэхүүний төрөлийн сонголтуудаа оруулна, грамм, кг, мг.., гэх мэт"
                  />
               </div>

               <StyledAction className="styled_btn">
                  <button disabled={!variant.choicesname} onClick={addChoice} className="actions v2">
                     <BsCheck2 /> <Ripple />
                  </button>
               </StyledAction>
            </div>
         </div>
         <div className="button_par">
            <ButtonComponent>Хадгалах</ButtonComponent>
         </div>
      </StyledVariantAction>
   );
};

const StyledVariantAction = styled.div`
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

const StyledVariant = styled.div`
   .default_paremt {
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
