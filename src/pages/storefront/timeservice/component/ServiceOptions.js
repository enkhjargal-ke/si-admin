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
const initial = {
   name: 'Service Option Combination 1',
   level: 1,
   branch: 'branch1',
   room: 'room1',
   key: 'string',
   parent_key: 'string',
};
const ServiceOptions = ({ name, control }) => {
   // const { field } = useController({ name: 'service_options', defaultValue: [], control });
   const { fields, append, remove, update } = useFieldArray({ control, name: 'service_options' });
   // console.log(fields)
   const [selectData, setSelectData] = useState(initialAction);
   const [typeModal, setTypeModal] = useState(false);

   // const fields = [
   //    {
   //       name: 'Combination 1',
   //       level: 1,
   //       branch: 'branch1',
   //       room: 'room1',
   //       key: 'neg',
   //       parent_key: '',
   //    },
   //    {
   //       name: 'Combination 2',
   //       level: 1,
   //       branch: 'branch1',
   //       room: 'room1',
   //       key: 'hoyor',
   //       parent_key: '',
   //    },
   //    {
   //       name: 'Combination 3',
   //       level: 2,
   //       branch: 'branch1',
   //       room: 'room1',
   //       key: 'guraw',
   //       parent_key: 'neg',
   //    },
   // ];
   const handle = (cond, type, data, index) => {
      if (type === 'edit' || type === 'delete') {
         setSelectData({ isOpen: false, type: type, data: data, index });
         setTypeModal(true);
      } else {
         setSelectData({ isOpen: cond, type: type, data: data });
      }
   };
   return (
      <ServiceOptionsC>
         <Table
            // loading={isLoading}
            columns={columnDef}
            data={
               fields
                  // ?.filter((item) => field.value.find((value) => value.id === item._id))
                  ?.map((item, index) => ({ ...item, index, handle })) ?? []
            }
            hidePagination
            hideHead
            // hideTh
         />
         <div
            className="new-field-action"
            onClick={() => {
               append(initial);
            }}
         >
            <AddTextButton text="Нэмэх" />
         </div>
         <Dialog
            title={
               <ModalHeader>
                  kk
                  {/* <img src={CT[selectedInp?.data?.type]?.icon} alt="svgs" className="mdl_img" />
                  {CT[selectedInp?.data?.type]?.title} */}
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
// const HandleContent = ({ setModalOpen, selected, append, update, remove }) => {
//    const { handleSubmit, control, setError, reset } = useForm({ defaultValues: initial });
//    useEffect(() => {
//       if (selected?.data) return reset(selected?.data);
//       reset(initial);
//    }, []);

//    return <StyledContent>

//    </StyledContent>;
// };
const ServiceOptionsC = styled.form`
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
      size: 120,
      cell: ({ row, getValue }) => {
         return <StyledIndex>{getValue()}</StyledIndex>;
      },
   },
   {
      header: 'Level',
      accessorKey: 'level',
      // size: 50,
      cell: ({ getValue }) => {
         return (
            <>{getValue()}</>
            // <StyledImage>
            //    {' '}
            //    <img src={getValue() ? getValue() : holder} alt="img" />
            // </StyledImage>
         );
      },
   },
   {
      header: '',
      accessorKey: 'name',
      size: 300,
      cell: ({ row, getValue }) => {
         return (
            <Popover
               side="left"
               align="center"
               content={<Actions data={row.original} action={row.original?.handle} index={row.original?.index} />}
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
