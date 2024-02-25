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

const SelectBranches = ({ control, name, multiple, padding, defaultBranches }) => {
   const [selectData, setSelectData] = useState(initialAction);
   const { field, fieldState } = useController({ control: control, name: name, rules: { required: 'Салбар оруулна уу' } });
   const [branches, setBranches] = useState([]);
   const mainRef = useRef();
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.branch}/list`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'branch/list',
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
      onSuccess: (resdata) => {
         setBranches(resdata.map((item) => ({ ...item._source, id: item?._id })));
      },
   });
   useEffect(() => {
      if (defaultBranches) {
         const dd = data.filter((item) => defaultBranches.find((it) => it.id === item._id));
         setBranches(dd.map((item) => ({ ...item._source, id: item?._id })));
      }
   }, [defaultBranches]);

   useEffect(() => {
      if (fieldState.error) {
         mainRef.current.scrollIntoView();
      }
   }, [fieldState.error]);
   return (
      <StyledSelect padding={padding}>
         <div className="table_head">
            <span className="text">Салбарууд</span>
            <AddTextButton onClick={() => setSelectData({ isOpen: true })} text="Салбар нэмэх, хасах" />
         </div>
         <div className="content" ref={mainRef}>
            <Table
               loading={isLoading}
               columns={columnDef}
               data={branches?.filter((item) => (multiple ? field.value?.find((value) => value.id === item.id) : field.value === item.id))}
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
            title="Салбарууд"
            open={selectData.isOpen}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <ProductList
               multiple={multiple}
               field={field}
               // data={branches?.map((item) => ({ id: item?._id, ...item?._source })) ?? []}
               data={branches}
               selected={selectData}
            />
         </Dialog>
      </StyledSelect>
   );
};

export default SelectBranches;
const ProductList = ({ data, field, multiple }) => {
   return (
      <StyledList>
         <div className="header_search"></div>
         <div className="list_parent">
            {data?.map((item, index) => {
               return (
                  <div
                     key={index}
                     onClick={() => {
                        if (multiple) {
                           field.value?.find((value) => item.id === value.id)
                              ? field.onChange(field.value?.filter((element) => element.id !== item.id))
                              : field.onChange([...(field.value ?? []), { id: item.id, name: item.name }]);
                        } else {
                           field.onChange(item.id);
                        }
                     }}
                     className="items"
                  >
                     {multiple ? (
                        <Checkbox checked={field.value?.find((value) => item.id === value.id) ? true : false} />
                     ) : (
                        <Checkbox checked={field.value === item.id ? true : false} />
                     )}
                     <img src={!item?.image || item?.image === '' ? holder : item?.image} alt="img" />
                     <span className="name">{item?.name}</span>
                  </div>
               );
            })}
         </div>
      </StyledList>
   );
};
const StyledList = styled.div`
   padding: 25px 0px;
   .list_parent {
      .items {
         padding: 14px 30px;
         display: grid;
         align-items: center;
         grid-template-columns: 40px 40px 1fr;
         gap: 18px;
         font-size: ${(props) => props.theme.fs2};
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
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
   padding: ${(props) => props.padding ?? `0px`};
   .content {
      position: relative;
   }
   .table_head {
      padding-bottom: 12px;
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      display: flex;
      align-items: center;
      justify-content: space-between;
      .text {
         font-weight: 600;
      }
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
