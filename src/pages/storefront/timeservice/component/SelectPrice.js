import { Button, Dialog, SelectInput, Table, TextInput } from 'components/custom';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import React, { useState } from 'react';
import { useController, useFieldArray, useForm } from 'react-hook-form';
import { GoArrowLeft, GoTrash } from 'react-icons/go';
import { IoAddOutline } from 'react-icons/io5';
import { MdCheck, MdEdit } from 'react-icons/md';
import styled from 'styled-components';
import { initialAction } from 'utils/config/enums';
const initialOption = {
   price_option_type: 'custom',
   price_option_label: '',
   price_options: [
      {
         label: 'Сонголт 1',
         price: 0,
      },
   ],
};
const typeOptions = Object.freeze([
   { value: 'fixed', label: 'Тогтмол' },
   { value: 'varied', label: 'Сонголттой' },
]);
const optionTypeOptions = Object.freeze([{ value: 'custom', label: 'custom' }]);

const SelectPrice = ({ control, data }) => {
   const [selectData, setSelectData] = useState(initialAction);
   const { field } = useController({ name: 'price', control });
   const handleData = (data) => {
      field.onChange(data);
      setSelectData({ isOpen: false });
   };
   const rowAction = (name, condition) => {
      if (name === 'action' && condition === 'edit') {
         setSelectData({ isOpen: true });
      }
   };
   return (
      <SelectPriceC>
         <div className="top">
            <SelectInput
               options={typeOptions}
               label="Үнийн төрөл"
               rules={{ required: 'Үнийн төрөл сонгоно уу' }}
               control={control}
               name="price.type"
            />
            <TextInput
               addonAfter="₮"
               name="price.price"
               control={control}
               isNumeric
               placeholder="Үнэ..."
               label="Үнэ"
               rules={{ required: 'Үнэ оруулна уу' }}
            />
         </div>
         {data?.type === 'varied' &&
            (!data.price_options || data.price_options.length === 0 ? (
               <div className="varied-container">
                  <div className="head">Үнийн сонголт нэмнэ үү</div>
                  <Button icon={<IoAddOutline />} className="add-btn" onClick={() => setSelectData({ isOpen: true })}>
                     Нэмэх
                  </Button>
               </div>
            ) : (
               <Table
                  hideHead
                  hidePagination
                  data={data.price_options?.map((el) => ({
                     show: true,
                     rowAction: rowAction,
                     ...el,
                  }))}
                  columns={columnDef}
               />
            ))}
         <Dialog title="Үнийн сонголт өөрчлөх" width={800} open={selectData.isOpen} onCancel={() => setSelectData({ isOpen: false })}>
            <SelectOption handleData={handleData} setSelectData={setSelectData} data={data}></SelectOption>
         </Dialog>
      </SelectPriceC>
   );
};

export default SelectPrice;
const SelectOption = ({ data, setSelectData, handleData }) => {
   const { handleSubmit, control } = useForm({ defaultValues: { ...initialOption, ...data } });
   const { fields: priceOptionsFields, append, remove, update } = useFieldArray({ control, name: 'price_options' });
   const rowAction = (name, condition, rowIndex) => {
      if (name === 'action' && condition === 'remove') {
         remove(rowIndex);
      } else {
         update(rowIndex, { ...priceOptionsFields[rowIndex], [name]: condition });
      }
   };
   const submitField = (data) => handleData(data);
   return (
      <SelectOptionsC>
         <div className="top padding">
            <SelectInput
               control={control}
               name="price_option_type"
               options={optionTypeOptions}
               label="Төрөл"
               isClearable={false}
               rules={{ required: 'Төрөл оруулна уу' }}
            />
            <TextInput
               name="price_option_label"
               label="Төрлийн нэр"
               control={control}
               rules={{ required: 'Төрлийн нэр оруулна уу' }}
               placeholder="Төрлийн нэр..."
            />
         </div>

         <div className="title">Сонголтууд</div>
         <Table
            editable
            hideHead
            hidePagination
            data={priceOptionsFields?.map((el) => ({
               ...el,
               rowAction: rowAction,
            }))}
            columns={columnDef}
         />
         <div
            className="new-field-action"
            onClick={() => {
               append({ label: `Сонголт ${priceOptionsFields.length + 1}`, price: 0 });
            }}
         >
            <AddTextButton text="Нэмэх" />
         </div>

         <div className="edit-mode-footer_actions">
            <Button
               icon={<GoArrowLeft />}
               onClick={() => {
                  setSelectData({ isOpen: false });
               }}
               variant="secondary"
            >
               Болих
            </Button>
            <Button
               icon={<MdCheck />}
               type="submit"
               onClick={(e) => {
                  e.preventDefault();
                  handleSubmit((data) => submitField(data))(e);
               }}
            >
               Хадгалах
            </Button>
         </div>
      </SelectOptionsC>
   );
};
const SelectPriceC = styled.div`
   padding: 24px;
   .top {
      display: flex;
      gap: 20px;
   }
   .varied-container {
      padding: 42px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      justify-content: center;
      text-align: center;
      border: solid 1px #dfe5eb;
      border-radius: 8px;
      .head {
         font-weight: 600;
      }
      .add-btn {
         justify-content: center;
      }
   }
`;
const SelectOptionsC = styled.div`
   .top {
      display: flex;
      gap: 40px;
   }
   .title {
      font-weight: 500;
      padding-bottom: 20px;
   }
   .inputs {
      margin-bottom: 0;
   }
   .new-field-action {
      background: ${(props) => props.boxBackground};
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
   .edit-mode-footer_actions {
      display: flex;
      margin-left: auto;
      margin-top: 20px;
      gap: 10px;
      justify-content: flex-end;
   }
`;
const columnDef = [
   {
      header: 'Нэр',
      accessorKey: 'label',
      size: 120,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return row.original?.show ? (
            <span>{getValue()}</span>
         ) : (
            <TextInput
               name="label"
               value={getValue()}
               className="inputs"
               onChange={(name, value) => row.original?.rowAction(name, value, row.index)}
            />
         );
      },
   },
   {
      header: 'Үнэ',
      accessorKey: 'price',
      size: 60,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return row.original?.show ? (
            <span>{getValue()}</span>
         ) : (
            <TextInput
               type="number"
               name="price"
               addonAfter="₮"
               value={getValue()}
               className="inputs"
               onChange={(name, value) => row.original?.rowAction(name, value, row.index)}
            />
         );
      },
   },
   {
      header: '',
      accessorKey: 'action',
      size: 60,
      enableSorting: false,
      cell: ({ row }) => {
         return (
            <StyledAction>
               {row.original.show ? (
                  <div className="cont" onClick={() => row.original?.rowAction('action', 'edit', row.index)}>
                     <MdEdit />
                  </div>
               ) : (
                  <div className="cont" onClick={() => row.original?.rowAction('action', 'remove', row.index)}>
                     <GoTrash />
                  </div>
               )}
            </StyledAction>
         );
      },
   },
];
const StyledAction = styled.div`
   display: flex;
   flex-direction: column;
   justify-content: flex-start;

   .cont {
      display: flex;
      border: 1px solid #dfe5eb;
      padding: 8px;
      border-radius: 50%;
      flex-shrink: 0;
      width: 35px;
      height: 100%;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      svg {
         width: 100%;
         height: 100%;
      }
   }
`;
