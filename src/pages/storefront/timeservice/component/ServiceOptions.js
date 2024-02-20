import { Dialog, Popover, Table } from 'components/custom';
import React, { useEffect, useState } from 'react';
import { useFieldArray } from 'react-hook-form';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { GoTrash } from 'react-icons/go';
import { LuSettings } from 'react-icons/lu';
import { styled } from 'styled-components';
import { initialAction } from 'utils/config/enums';
import SelectServiceOptions from './SelectServiceOption';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import { IoIosAdd } from 'react-icons/io';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
const ServiceOptions = ({ name, control, branches, rooms }) => {
   // const { fields, insert, remove, update, append } = useFieldArray({ control, name, keyName: 'key' });
   const { fields, insert, remove, update, append } = useFieldArray({ control, name });
   const [selectData, setSelectData] = useState(initialAction);
   const [typeModal, setTypeModal] = useState(false);
   const handle = (cond, type, data, index) => {
      setSelectData({ isOpen: cond, type: type, data: data, index });
      setTypeModal(true);
   };

   const [tableData, setTableData] = useState([]);
   useEffect(() => {
      setTableData(
         fields?.map((item, index) => {
            return {
               ...item,
               data: item,
               index,
               handle,
               isCollapsed: false,
               branches,
               rooms,
               isActive: fields.find((it) => it.parent_key === item.key) ? true : false,
               childLength: fields.filter((it) => it.parent_key === item.key).length,
            };
         })
      );
   }, [fields]);

   return (
      <ServiceOptionsC>
         <Table
            columns={columnDef}
            data={tableData ?? []}
            isScroll
            hidePagination
            hideHead
            rowClick={(row, dd) => {
               const collapsedItems = fields?.filter((item) => item?.parent_key === row?.key);
               const newArr = [...tableData];
               collapsedItems.map((item) => {
                  const findItem = newArr.find((it) => it.key === item.key);
                  findItem.isCollapsed = !findItem.isCollapsed;
               });
               const currentRow = newArr.find((item) => item.key === row?.key);
               currentRow.isActive = !currentRow?.isActive;
               setTableData(newArr);
            }}
         />
         <div className="wrapper">
            <div
               className="new-field-action"
               onClick={() => {
                  handle(true, 'add');
               }}
            >
               <AddTextButton text="Нэмэх" />
            </div>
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
            <SelectServiceOptions
               selected={selectData}
               setModalOpen={setTypeModal}
               insert={insert}
               append={append}
               update={update}
               remove={remove}
               branches={branches}
               rooms={rooms}
            />
         </Dialog>
      </ServiceOptionsC>
   );
};

export default ServiceOptions;
const ServiceOptionsC = styled.div`
   width: 100%;
   .wrapper {
      padding: 24px;
      .new-field-action {
         background-color: #fff;
         border: dashed 1px #3899ec;
         border-radius: 6px;
         cursor: pointer;
         height: 60px;
         width: 100%;

         display: flex;
         align-items: center;
         justify-content: center;
         cursor: pointer;
      }
   }
`;
const columnDef = [
   {
      header: 'Үйлчилгээний төрлийн нэр',
      accessorKey: 'name',
      cell: ({ row, getValue }) => {
         return (
            <StyledIndex isactive={`${row.original.isActive}`} level={row?.original?.level}>
               <div className={`arrow_icon ${row.original.childLength === 0 ? 'hidden' : ''}`}>
                  <MdOutlineKeyboardArrowRight />
               </div>
               {getValue()}
            </StyledIndex>
         );
      },
   },
   {
      header: 'Түвшин',
      accessorKey: 'level',
   },
   {
      header: 'Салбар',
      accessorKey: 'branch',
      cell: ({ row, getValue }) => {
         return <>{row.original?.branches.find((item) => item.id === getValue())?.name}</>;
      },
   },
   {
      header: 'Өрөө',
      accessorKey: 'room',
      cell: ({ row, getValue }) => {
         return <>{row.original?.rooms.find((item) => item.id === getValue())?.name}</>;
      },
   },
   {
      header: '',
      accessorKey: 'actions',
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
         <div className="items" onClick={(e) => action(true, 'edit', data, index)}>
            <LuSettings />
            Засах
         </div>
         <div className="items" onClick={(e) => action(true, 'delete', data, index)}>
            <GoTrash />
            Устгах
         </div>
         {data.level < 3 && (
            <div className="items" onClick={(e) => action(true, 'addOption', data, index)}>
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
   padding-left: ${(props) => (props.level !== 1 ? `${props.level * 10}px` : '')};
   position: relative;
   display: flex;
   align-items: center;
   gap: 5px;
   .arrow_icon {
      transition: all 0.2s ease;
      transform-origin: center;
      transform: rotate(${(props) => (props.isactive === 'true' ? `90` : `0`)}deg);
      svg {
         font-size: 20px;
         color: ${(props) => props.theme.lightTextColor};
      }
   }
   .hidden {
      visibility: hidden;
   }
`;
