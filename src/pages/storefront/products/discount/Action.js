import React, { useEffect, useState } from 'react';
import { useForm, useController } from 'react-hook-form';
import request, { useReFetch } from 'utils/request';
import { useMutation, useQuery } from '@tanstack/react-query';
import { TextInput, Button, Checkbox, Table, Dialog } from 'components/custom';
import { actionTypes } from 'utils/config/enums';
import AddTextButton from '../component/AddTextButton';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import { holder } from '..';
import DateInput from 'components/Inputs/DateInput';
import DeleteContent from 'components/DeleteContent';
import { initialAction } from 'utils/config/enums';
import { CommaToPrice } from 'utils/CellRenders';

const initial = { name: '', description: '', startAt: '', endAt: '', amount: '', productIds: [], type: 'product_fixed' };

const Action = ({ selected, handle }) => {
   const [selectData, setSelectData] = useState(initialAction);
   const { handleSubmit, control, reset } = useForm({ defaultValues: initial });
   const { field } = useController({ control: control, name: 'productIds', defaultValue: [] });

   const { data: products, isLoading: productLoad } = useQuery({
      queryKey: [`${qKey.product}/search`],
      queryFn: () => request({ url: `product/search`, mainUrl: window.urls.product }),
   });

   useEffect(() => {
      if (selected.type !== 'add') {
         reset(selected.data);
      }
   }, []);

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            url: `discount${selected.data?.id ? `/${selected.data?.id}` : ``}`,
            method: actionTypes[selected.type]?.method,
            body: body,
         }),
      onSuccess: () => {
         useReFetch(qKey.discount);
         handle(false, handle.type);
      },
   });

   if (selected.type === 'delete') {
      return <DeleteContent isLoading={isLoading} modal={handle} handle={() => mutate(selected.data)} />;
   }

   return (
      <StyledAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => mutate({ ...data, amount: CommaToPrice(data?.amount) }))(e);
         }}
      >
         <div className="rowv2">
            <TextInput rules={{ required: 'Нэр оруулна уу' }} name="name" control={control} placeholder="Нэр" label="Нэр" />
            <TextInput
               addonAfter="₮"
               // type="number"
               name="amount"
               isNumeric
               style={{ textAlign: 'right' }}
               control={control}
               placeholder="0.00"
               label="Дүн"
               rules={{ required: 'Үнийн дүн оруулна уу' }}
            />
         </div>

         <TextInput
            rules={{ required: 'Тайлбараа оруулна уу' }}
            name="description"
            control={control}
            placeholder="Тайлбар"
            type="textarea"
            label="Тайлбар"
         />

         <div className="row">
            <DateInput label="Эхлэх огноо" name="startAt" control={control} rules={{ required: 'Эхлэх огноогоо оруулна уу' }} />
            <DateInput label="Дуусах огноо огноо" name="endAt" control={control} rules={{ required: 'Дуусах огноо огноогоо оруулна уу' }} />
         </div>

         <div className="table_parent">
            <div className="table_head">
               <span className="text">Бүтээгдэхүүнүүд</span>
               <AddTextButton onClick={() => setSelectData({ isOpen: true })} text="Бүтээгдэхүүн нэмэх, хасах" />
            </div>
            <Table
               loading={productLoad}
               columns={columnDef}
               data={
                  products?.hits.hits
                     ?.filter((item) => field.value.includes(item._id))
                     ?.map((item) => ({ id: item?._id, ...item?._source })) ?? []
               }
               hidePagination
               hideHead
               hideTh
            />
         </div>

         <Dialog
            depth={1}
            width={550}
            drawer
            title="Бүтээгдэхүүнүүд"
            open={selectData.isOpen}
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <ProductList
               field={field}
               data={products?.hits.hits?.map((item) => ({ id: item?._id, ...item?._source })) ?? []}
               selected={selectData}
            />
         </Dialog>

         <div className="button_par">
            <Button loading={isLoading} type="submit" icon={actionTypes[selected.type]?.icon}>
               {actionTypes[selected.type]?.button_text}
            </Button>
         </div>
      </StyledAction>
   );
};

export default Action;

const ProductList = ({ data, field }) => {
   return (
      <StyledList>
         <div className="header_search"></div>
         <div className="list_parent">
            {data?.map((item, index) => {
               return (
                  <div
                     key={index}
                     onClick={() =>
                        field.value?.includes(item.id)
                           ? field.onChange(field.value?.filter((element) => element !== item.id))
                           : field.onChange([...(field.value ?? []), item.id])
                     }
                     className="items"
                  >
                     <Checkbox checked={field.value?.includes(item.id)} />
                     <img src={item?.image ?? holder} alt="img" />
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

const StyledAction = styled.form`
   //    padding: 25px 30px;
   .table_parent {
      .table_head {
         padding-bottom: 12px;
         font-size: ${(props) => props.theme.fs2};
         color: ${(props) => props.theme.lightTextColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
         display: flex;
         align-items: center;
         justify-content: space-between;
      }
   }
   .row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 25px;
   }
   .rowv2 {
      display: grid;
      grid-template-columns: 1fr 200px;
      grid-gap: 25px;
   }
   .slugify {
      margin-bottom: 25px;
      color: ${(props) => props.theme.lightTextColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
   }
   .button_par {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding-top: 30px;
      button {
         display: flex;
         align-items: center;
         svg {
            font-size: 17px;
         }
      }
   }
`;

const columnDef = [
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
   },
];

const StyledImage = styled.div`
   display: grid;
   place-items: center;
   img {
      border-radius: ${(props) => props.theme.halfBorderRadius};
      width: 30px;
      height: 30px;
      overflow: hidden;
      object-fit: cover;
   }
`;
