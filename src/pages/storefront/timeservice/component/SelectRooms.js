import { useQuery } from '@tanstack/react-query';
import { Checkbox, Dialog, ErrorMessage, Table } from 'components/custom';
import { holder } from 'pages/storefront/products';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import React, { useEffect, useRef, useState } from 'react';
import { useController } from 'react-hook-form';
import styled from 'styled-components';
import { initialAction } from 'utils/config/enums';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const SelectRooms = ({ control, name, multiple, branches, padding, defaultRooms }) => {
   const [selectData, setSelectData] = useState(initialAction);
   const { field, fieldState } = useController({ control: control, name: name, rules: { required: 'Өрөө оруулна уу' } });
   const [rooms, setRooms] = useState([]);
   const mainRef = useRef();

   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.room}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'room/search',
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
      onSuccess: (resdata) => {
         // if (defaultRooms) {
         //    const data = resdata.filter((item) => defaultRooms.find((it) => it.id === item._id));
         //    setData(data.map((item) => ({ ...item._source, id: item?._id })));
         // } else {
         setRooms(resdata.map((item) => ({ ...item._source, id: item?._id })));
         // }
      },
   });
   useEffect(() => {
      if (defaultRooms) {
         const dd = data.filter((item) => defaultRooms.find((it) => it.id === item._id));
         setRooms(dd.map((item) => ({ ...item._source, id: item?._id })));
      }
   }, [defaultRooms]);

   useEffect(() => {
      if (multiple) {
         const activeRoom = rooms.filter((item) => branches.find((it) => it.id === item.branch));
         if (field.value.length !== 0) {
            field.onChange(field.value.filter((item) => activeRoom.find((it) => it.id === item.id)));
         }
      } else {
         field.onChange('');
      }
   }, [branches]);

   useEffect(() => {
      if (fieldState.error) {
         mainRef.current.scrollIntoView();
      }
   }, [fieldState.error]);

   return (
      <StyledSelect padding={padding}>
         <div className="table_head">
            <span className="text">Өрөөнүүд</span>
            <AddTextButton onClick={() => setSelectData({ isOpen: true })} text="Өрөө нэмэх, хасах" />
         </div>
         <div className="content" ref={mainRef}>
            <Table
               loading={isLoading}
               columns={columnDef}
               data={rooms?.filter((item) => (multiple ? field.value?.find((value) => value.id === item?.id) : field.value === item.id))}
               hidePagination
               hideHead
               hideTh
            />
            <ErrorMessage error={fieldState.error} />
         </div>

         <Dialog
            depth={1}
            width={550}
            drawer
            title="Өрөөнүүд"
            open={selectData.isOpen}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <ProductList branches={branches} field={field} data={rooms} selected={selectData} multiple={multiple} />
         </Dialog>
      </StyledSelect>
   );
};

export default SelectRooms;
const ProductList = ({ data, field, branches, multiple }) => {
   return (
      <StyledList>
         {multiple ? (
            <>
               {branches?.map((branch, index) => {
                  return (
                     <div key={index} className="branch-container">
                        <div className="header_search">
                           <div className="head">{branch.name}</div>
                        </div>
                        <div className="list_parent">
                           {data?.map((item, index) => {
                              return (
                                 branch.id === item.branch && (
                                    <div
                                       key={index}
                                       onClick={() =>
                                          field.value?.find((value) => item.id === value.id)
                                             ? field.onChange(field.value?.filter((element) => element.id !== item.id))
                                             : field.onChange([...(field.value ?? []), { id: item.id, name: item.name, branch: branch.id }])
                                       }
                                       className="items"
                                    >
                                       <Checkbox checked={field.value?.find((value) => item.id === value.id) ? true : false} />
                                       <img src={!item?.image || item?.image === '' ? holder : item?.image} alt="img" />
                                       <span className="name">{item?.name}</span>
                                    </div>
                                 )
                              );
                           })}
                        </div>
                     </div>
                  );
               })}
            </>
         ) : (
            <>
               <div className="list_parent">
                  {data?.map((item, index) => {
                     return (
                        branches === item.branch && (
                           <div key={index} onClick={() => field.onChange(item.id)} className="items">
                              <Checkbox checked={field.value === item.id ? true : false} />
                              <img src={!item?.image || item?.image === '' ? holder : item?.image} alt="img" />
                              <span className="name">{item?.name}</span>
                           </div>
                        )
                     );
                  })}
               </div>
            </>
         )}
      </StyledList>
   );
};
const StyledList = styled.div`
   .branch-container {
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      padding: 25px;
   }
   // padding: 25px;
   .list_parent {
      .items {
         padding: 14px 30px;
         display: grid;
         align-items: center;
         grid-template-columns: 40px 40px 1fr;
         gap: 18px;
         font-size: ${(props) => props.theme.fs2};
         cursor: pointer;
         &:last-child {
            border-bottom: none;
         }
         img {
            width: 100%;
            aspect-ratio: 1/1;
            object-fit: cover;
            border-radius: 50%;
         }
         &:hover {
            background-color: ${(props) => props.theme.bgHover};
         }
      }
   }
`;
const StyledSelect = styled.div`
   margin-top: 24px;
   padding: ${(props) => props.padding ?? `0px`};
   .table_head {
      padding-bottom: 12px;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      display: flex;
      align-items: center;
      justify-content: space-between;
   }
   .content {
      position: relative;
   }
`;
const columnDef = [
   {
      header: '',
      accessorKey: 'index',
      size: 20,
      cell: ({ row }) => {
         return <StyledIndex>{row.index + 1}.</StyledIndex>;
      },
   },
   {
      header: '',
      accessorKey: 'image',
      size: 50,
      cell: ({ getValue }) => {
         return (
            <StyledImage>
               {' '}
               <img src={getValue() ? getValue() : holder} alt="img" />
            </StyledImage>
         );
      },
   },
   {
      header: '',
      accessorKey: 'name',
      size: 300,
   },
];
const StyledIndex = styled.div`
   font-weight: ${(props) => props.theme.fontSemiBold};
   color: ${(props) => props.theme.lightTextColor};
`;
const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 28px;
      height: 28px;
      overflow: hidden;
      object-fit: cover;
   }
`;
