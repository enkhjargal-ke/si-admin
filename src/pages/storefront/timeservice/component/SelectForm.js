import React, { useEffect, useState } from 'react';
import { useController, useForm, Controller, useFieldArray, useWatch } from 'react-hook-form';
import { GoTrash } from 'react-icons/go';
import { LuSettings } from 'react-icons/lu';
import { styled } from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import { MdClose, MdDone, MdEdit } from 'react-icons/md';
import { HiOutlineDuplicate } from 'react-icons/hi';
import { Button, Checkbox, SelectInput, TextInput } from 'components/custom';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
const initialField = {
   label: '',
   type: '',
   placeholder: '',
   required: false,
   choices: [],
};

const typeOptions = Object.freeze([
   { value: 'text', label: 'text' },
   { value: 'textarea', label: 'textarea' },
   { value: 'radio', label: 'radio' },
   { value: 'checkbox', label: 'checkbox' },
   { value: 'select', label: 'select' },
   { value: 'date', label: 'date' },
   { value: 'number', label: 'number' },
]);

const SelectForm = ({ control, name, data, setValue }) => {
   // const {
   //    handleSubmit,
   //    control,
   //    formState: { isDirty },
   // } = useForm({ defaultValues: data });
   const { fields, append, remove, update } = useFieldArray({ control, name: 'booking_form.fields' });

   const onSubmit = (data) => {
      console.log(data);
   };

   return (
      <WrapperBox padding="24px" className="wrap_box">
         <SelectFormContainer
         // onSubmit={(e) => {
         //    e.stopPropagation();
         //    // handleSubmit((data) => onSubmit(data))(e);
         // }}
         >
            <TextInput name="booking_form.name" label="Нэр" control={control} rules={{ required: 'Нэр оруулна уу' }} placeholder="Нэр..." />
            <TextInput
               name="booking_form.description"
               label="Тайлбар"
               control={control}
               rules={{ required: 'Тайлбар оруулна уу' }}
               placeholder="Тайлбар..."
            />
            {fields?.map((item, index) => {
               return <FormField data={item} key={index} removeField={remove} appendField={append} updateField={update} index={index} />;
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
   const { handleSubmit, control, reset } = useForm({ defaultValues: data });
   // const { fields, append, remove, update } = useFieldArray({ control, name: 'choices' });
   const [edit, setEdit] = useState(true);
   const submitField = (data) => {
      updateField(index, data);
      setEdit(false);
   };
   useEffect(() => {
      reset(data);
   }, [edit]);
   return (
      <StyledField>
         {!edit && (
            <div className="view-mode-container">
               <div className="mandatory-star">{data.required ? '*' : ''}</div>
               <div>{data.label}</div>
               <div className="view-mode-action">
                  <Actions setEdit={setEdit} remove={removeField} index={index} />
               </div>
            </div>
         )}
         {edit && (
            <div className="edit-mode-container">
               <div className="edit-mode-container">
                  <SelectInput
                     control={control}
                     //  name={`fields[${index}].type`}
                     name={`type`}
                     options={typeOptions}
                     label="Талбарын төрөл"
                     //  isClearable={false}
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
                              setEdit(false);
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

const Actions = ({ setEdit, remove, index }) => {
   return (
      <StyledAction>
         <div className="items" onClick={() => remove(index)}>
            <GoTrash />
         </div>

         <div className="items" onClick={() => {}}>
            <HiOutlineDuplicate />
         </div>

         <div className="items" onClick={() => setEdit(true)}>
            <MdEdit />
         </div>
      </StyledAction>
   );
};
export default SelectForm;
const SelectFormContainer = styled.form`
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
const StyledField = styled.form`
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
