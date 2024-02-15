import React, { useEffect, useState } from 'react';
import { useController, useForm, Controller, useFieldArray, useWatch } from 'react-hook-form';
import { GoTrash } from 'react-icons/go';
import { LuSettings } from 'react-icons/lu';
import { keyframes, styled } from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import { MdClose, MdDone, MdEdit } from 'react-icons/md';
import { HiOutlineDuplicate } from 'react-icons/hi';
import { Button, Checkbox, SelectInput, TextInput } from 'components/custom';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import { BiCheckSquare } from 'react-icons/bi';
// import { StyledSelectBody } from '../components/Styles';

import { MdShortText, MdRadioButtonChecked, MdOutlineArrowDropDownCircle } from 'react-icons/md';
import { BsCalendar2Date, BsTextParagraph } from 'react-icons/bs';
import { PiListNumbers } from 'react-icons/pi';
import { IoClose } from 'react-icons/io5';

const initialField = {
   label: 'Талбарын нэр',
   type: 'text',
   placeholder: 'Талбарын нэр',
   required: false,
   choices: [],
};

const typeOptions = Object.freeze([
   { value: 'text', label: 'text', icon: <MdShortText /> },
   { value: 'textarea', label: 'textarea', icon: <BsTextParagraph /> },
   { value: 'radio', label: 'radio', group: 'select', icon: <MdRadioButtonChecked /> },
   { value: 'checkbox', label: 'checkbox', group: 'select', icon: <BiCheckSquare /> },
   { value: 'select', label: 'select', group: 'select', icon: <MdOutlineArrowDropDownCircle /> },
   { value: 'date', label: 'date', icon: <BsCalendar2Date /> },
   { value: 'number', label: 'number', icon: <PiListNumbers /> },
]);

const SelectForm = ({ control, name, data, setValue }) => {
   const { fields, append, remove, update } = useFieldArray({ control, name: 'booking_form.fields' });

   const onSubmit = (data) => {
      console.log(data);
   };

   return (
      <WrapperBox padding="24px" className="wrap_box">
         <SelectFormContainer>
            <TextInput name="booking_form.name" label="Нэр" control={control} rules={{ required: 'Нэр оруулна уу' }} placeholder="Нэр..." />
            <TextInput
               name="booking_form.description"
               label="Тайлбар"
               control={control}
               rules={{ required: 'Тайлбар оруулна уу' }}
               placeholder="Тайлбар..."
            />
            {fields?.map((item, index) => {
               return <FormField data={item} key={index} removeField={remove} updateField={update} index={index} />;
            })}
            <div
               className="new-field-action"
               onClick={() => {
                  append(initialField);
               }}
            >
               <AddTextButton text="Талбар нэмэх" />
            </div>
            {/* <div className="form-action">
               <Button disabled={!isDirty} type="submit" className="main">
                  Хадгалах
               </Button>
            </div> */}
         </SelectFormContainer>
      </WrapperBox>
   );
};

const FormField = ({ removeField, updateField, data, index }) => {
   const { handleSubmit, control, reset, watch, setValue } = useForm({ defaultValues: data });
   // const { fields: choices, append, remove, update } = useFieldArray({ control, name: 'choices' });
   const field = watch();
   const [collapse, setCollapse] = useState(false);
   const findedCol = typeOptions?.find((el) => el.value === field?.type);

   const chAction = (length) => {
      return `Сонголт ${length + 1}`;
   };
   useEffect(() => {
      if (findedCol.group === 'select' && field.choices.length === 0) {
         setValue('choices', [chAction(0)]);
      }
   }, [findedCol]);

   const handleChoice = (type, index, value) => {
      if (type === 'add') {
         setValue('choices', [...field.choices, chAction(field.choices.length)]);
      } else if (type === 'remove') {
         setValue(
            'choices',
            field.choices.filter((item, ind) => index !== ind)
         );
      } else if (type === 'update') {
         let arr = field.choices;
         arr.splice(index, 1, value);
         setValue('choices', arr);
      }
   };
   const submitField = (data) => {
      updateField(index, data);
      setCollapse(false);
   };
   useEffect(() => {
      reset(data);
   }, [collapse]);
   return (
      <StyledField>
         {!collapse && (
            <div className="view-mode-container">
               <div className="mandatory-star">{data.required ? '*' : ''}</div>
               <div>{data.label}</div>
               {/* {findedCol.group === 'select' && <div className="choices">{data.choices}</div>} */}
               <div className="view-mode-action">
                  <Actions setCollapse={setCollapse} remove={removeField} index={index} />
               </div>
            </div>
         )}
         {collapse && (
            <div className="edit-mode-container">
               <div className="edit-mode-container">
                  <SelectInput
                     control={control}
                     name={`type`}
                     options={typeOptions}
                     label="Талбарын төрөл"
                     rules={{ required: 'Талбарын төрөл сонгоно уу' }}
                  />

                  <TextInput
                     control={control}
                     name={`label`}
                     rules={{ required: 'Талбарын нэр оруулна уу' }}
                     label="Талбарын нэр"
                     placeholder="Талбарын нэр"
                  />

                  <TextInput
                     control={control}
                     name={`placeholder`}
                     rules={{ required: 'Placeholder оруулна уу' }}
                     label="Placeholder"
                     placeholder="Placeholder"
                  />

                  {findedCol?.group === 'select' && (
                     <StyledSelectBody>
                        <div className="title">Сонголтууд</div>
                        {field.choices.map((el, ind) => {
                           return (
                              <div className="choice_items" key={ind}>
                                 <div className="tag_svg">{findedCol?.icon}</div>
                                 <TextInput
                                    name="label"
                                    type="text"
                                    value={el}
                                    onChange={(e, value) => {
                                       handleChoice('update', ind, value);
                                    }}
                                    className="nomargin"
                                 />
                                 <Button
                                    disabled={field.choices?.length < 2}
                                    onClick={() => handleChoice('remove', ind)}
                                    className={`close_button ${field.choices?.length < 2 ? `hide` : ``}`}
                                    variant="default"
                                 >
                                    <IoClose />
                                 </Button>
                              </div>
                           );
                        })}
                        <div className="choice_items last_one">
                           <div className="tag_svg">{findedCol?.icon}</div>
                           <Button
                              sizes="sm"
                              onClick={() => {
                                 handleChoice('add');
                              }}
                              variant="default"
                           >
                              Сонголт нэмэх
                           </Button>
                        </div>
                     </StyledSelectBody>
                  )}

                  <div className="edit-mode-footer">
                     <Controller
                        control={control}
                        name={`required`}
                        render={({ field }) => {
                           return (
                              <Checkbox
                                 onChange={(e) => field.onChange(e)}
                                 checked={field.value}
                                 label="Заавал бөглөх"
                                 tooltip={'Шаардлагатай талбар болгох'}
                              />
                           );
                        }}
                     />

                     <div className="edit-mode-footer_actions">
                        <Button
                           icon={<MdClose />}
                           onClick={() => {
                              setCollapse(false);
                           }}
                           width="100%"
                           variant="default"
                        />
                        <Button
                           icon={<MdDone />}
                           onClick={(e) => {
                              e.preventDefault();
                              handleSubmit((data) => submitField(data))(e);
                           }}
                           width="100%"
                           variant="default"
                        />
                     </div>
                  </div>
               </div>
            </div>
         )}
      </StyledField>
   );
};

const Actions = ({ setCollapse, remove, index }) => {
   return (
      <StyledAction>
         <div className="items" onClick={() => remove(index)}>
            <GoTrash />
         </div>

         <div className="items" onClick={() => {}}>
            <HiOutlineDuplicate />
         </div>

         <div className="items" onClick={() => setCollapse(true)}>
            <MdEdit />
         </div>
      </StyledAction>
   );
};
export default SelectForm;
const SelectFormContainer = styled.div`
   .new-field-action {
      background-color: #fff;
      border: dashed 1px #3899ec;
      border-radius: 6px;
      cursor: pointer;
      height: 60px;
      margin-top: 12px;
      width: 100%;

      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
   }
   .form-action {
      margin-top: 12px;
      display: flex;
      justify-content: end;
      max-width: 100%;
   }
`;
const StyledField = styled.div`
   box-sizing: border-box;
   max-width: 100%;
   .view-mode-container {
      align-items: center;
      border: solid 1px #dfe5eb;
      border-radius: 6px;
      display: flex;
      margin-top: 12px;
      min-height: 30px;
      padding: 14px 24px;
      gap: 5px;
      .mandatory-star {
         padding-right: 6px;
         padding-top: 5px;
         width: 9px;
         font-size: 16px;
      }
      .view-mode-action {
         margin-left: auto;
      }
   }
   .view-mode-container:hover {
      background-color: #f4fafe;
   }
   .edit-mode-container {
      background-color: #f4fafe;
      border: solid 1px #dfe5eb;
      border-radius: 6px;
      margin-top: 12px;
      padding: 24px 36px;
      .edit-mode-footer {
         display: flex;
         .edit-mode-footer_actions {
            display: flex;
            margin-left: auto;
         }
      }
   }
`;
const StyledAction = styled.div`
   padding: 10px 0px;
   display: flex;
   .items {
      padding: 5px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 11px;
      font-size: ${(props) => props.theme.fs2};

      svg {
         font-size: 16px;
      }
      &:hover {
         color: ${(props) => props.theme.mainColor};
         background-color: ${(props) => props.theme.lightMainColor};
         svg {
            color: ${(props) => props.theme.mainColor};
         }
         border-radius: 50%;
      }
   }
`;
const fadeInUp = keyframes`
0% { transform:translateY(25px); opacity:0; }
100% { transform:translateY(0px); opacity:1; }
`;

const StyledSelectBody = styled.div`
   padding-bottom: 24px;
   display: flex;
   flex-direction: column;
   gap: 20px;
   .nomargin {
      margin-bottom: 0;
   }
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
      .close_button {
         all: unset;
         cursor: pointer;
         display: flex;
         align-items: center;
         justify-content: center;
         border: 1px solid transparent;
         border-radius: 50px;
         height: 100%;
         padding: 5px;
         margin-top: 10px;
         scale: 1;
         transition: all 0.3s ease;
         &:hover {
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
         }
      }
      .hide {
         opacity: 0;
         scale: 0;
      }
      .tag_svg {
         height: 100%;
         display: flex;
         align-items: center;
         svg {
            opacity: 0.5;
         }
      }
   }
`;
