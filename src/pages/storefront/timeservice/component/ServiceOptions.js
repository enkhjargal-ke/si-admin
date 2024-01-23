import { Dialog, Popover, Table } from 'components/custom';
import React, { useState } from 'react';
import { useFieldArray } from 'react-hook-form';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { GoTrash } from 'react-icons/go';
import { LuSettings } from 'react-icons/lu';
import { styled } from 'styled-components';
import { initialAction } from 'utils/config/enums';
import SelectServiceOptions from './SelectServiceOption';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import { IoIosAdd } from 'react-icons/io';
const ServiceOptions = ({ name, control }) => {
   const { fields, append, remove, update } = useFieldArray({ control, name: 'service_options', keyName: 'key' });
   const [selectData, setSelectData] = useState(initialAction);
   const [typeModal, setTypeModal] = useState(false);
   console.log(fields);
   const handle = (cond, type, data, index) => {
      setSelectData({ isOpen: cond, type: type, data: data, index });
      setTypeModal(true);
   };
   return (
      <ServiceOptionsC>
         <Table
            columns={columnDef}
            data={fields?.map((item, index) => ({ ...item, data: item, index, handle })) ?? []}
            hidePagination
            hideHead
            // width="100px"
         />
         <div
            className="new-field-action"
            onClick={() => {
               handle(true, 'add');
            }}
         >
            <AddTextButton text="Нэмэх" />
         </div>
         <Dialog
            title={
               <ModalHeader>
                  {selectData.type === 'edit'
                     ? `${selectData.data.name} засах`
                     : selectData.type === 'delete'
                     ? selectData.data.name
                     : 'Option үүсгэх'}
               </ModalHeader>
            }
            width={500}
            open={typeModal}
            onCancel={() => setTypeModal(false)}
         >
            <SelectServiceOptions selected={selectData} setModalOpen={setTypeModal} append={append} update={update} remove={remove} />
         </Dialog>
      </ServiceOptionsC>
   );
};

export default ServiceOptions;
const ServiceOptionsC = styled.div`
   width: 100%;
   padding: 24px;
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
`;
const columnDef = [
   {
      header: 'Service Option name',
      accessorKey: 'name',
      // size: '120px',
      cell: ({ row, getValue }) => {
         return <StyledIndex>{getValue()}</StyledIndex>;
      },
   },
   {
      header: 'Level',
      accessorKey: 'level',
      size: 50,
   },
   {
      header: '',
      accessorKey: 'name',
      // size: 300,
      cell: ({ row, getValue }) => {
         return (
            <Popover
               side="left"
               align="center"
               content={<Actions data={row.original?.data} action={row.original?.handle} index={row.original?.index} />}
            >
               <div className="action">
                  <BsThreeDotsVertical />
               </div>
            </Popover>
         );
      },
   },
];
const Actions = ({ data, action, index }) => {
   return (
      <StyledAction>
         <div className="items" onClick={() => action(true, 'edit', data, index)}>
            <LuSettings />
            Засах
         </div>
         <div className="items" onClick={() => action(true, 'delete', data, index)}>
            <GoTrash />
            Устгах
         </div>
         {data.level < 3 && (
            <div className="items" onClick={() => action(true, 'addOption', data, index)}>
               <IoIosAdd />
               Дотор option нэмэх
            </div>
         )}
      </StyledAction>
   );
};
const ModalHeader = styled.div`
   display: flex;
   align-items: center;
   gap: 15px;
   .mdl_img {
      width: 30px;
   }
`;
const StyledAction = styled.div`
   padding: 14px 0px;
   .items {
      padding: 10px 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: ${(props) => props.theme.fs2};
      svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 17px;
      }
      &:hover {
         color: ${(props) => props.theme.mainColor};
         background-color: ${(props) => props.theme.lightMainColor};
         svg {
            color: ${(props) => props.theme.mainColor};
         }
      }
   }
`;
const StyledIndex = styled.div`
   font-weight: ${(props) => props.theme.fontSemiBold};
   color: ${(props) => props.theme.lightTextColor};
`;
