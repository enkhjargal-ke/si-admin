import React, { useEffect, useState } from 'react';
import { TextInput, Button, Switch, Dialog, Skeleton } from 'components/custom';
import { useForm, Controller } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import styled from 'styled-components';
import MediaInp from 'pages/storefront/content/components/MediaInp';
import { IoIosAdd } from 'react-icons/io';
import { CiTrash } from 'react-icons/ci';
import { MdCheck } from 'react-icons/md';
import { HiMiniChevronRight } from 'react-icons/hi2';
import { qKey } from 'utils/config/queryKeys';
import DeleteContent from 'components/DeleteContent';

const initial = { name: '', image: '', icon: '', published: true };
const CategoryAction = ({ selectAction, selected, setPathInfo, pathinfo, NavLink }) => {
   // const fromRef = useRef();
   const isUpdate = selected?.type !== 'add';
   // const [actionType, setActionType] = useState({ type: "default", data:{} });
   const [confirm, setConfirm] = useState(false);
   const {
      handleSubmit,
      control,
      reset,
      watch,
      formState: { isDirty },
   } = useForm({ defaultValues: initial });

   const parentCat = watch();

   useEffect(() => {
      if (!isUpdate) {
         reset(initial);
      }
   }, [selected?.type]);

   const { isLoading: fetchLoad, data: dataOne } = useQuery({
      enabled: Boolean(selected?.data?.id),
      queryKey: [`${qKey.category}/${selected?.data?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `category/${selected?.data?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id });
         setPathInfo((prev) => ({ ...prev, [resdata?._source?.depth]: resdata }));
      },
   });

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: isUpdate ? body.method ?? 'put' : 'post',
            url: `category${isUpdate ? `/${selected.data.id}` : ``}`,
            body: Object?.keys(pathinfo)?.length > 1 ? { ...body, parentId: pathinfo?.[Object?.keys(pathinfo)?.length - 2]?._id } : body,
            // body: { ...body, parentId: pathinfo?.[Object?.keys(pathinfo)?.length - 1]?._id ??'0' },
         }),
      onSuccess: (resdata) => {
         useReFetch(`${qKey.category}/search`);
         setConfirm(false);
         if (resdata._source?.depth === 0) {
            selectAction({ isCancel: true });
            return;
         }

         NavLink(resdata._source?.depth - 1);
      },
   });

   return (
      <StyledCategory onSubmit={handleSubmit((data) => mutate(data))}>
         <div className="button_header">
            {selected?.data?.id ? (
               <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                  Устгах
               </Button>
            ) : (
               <div />
            )}
            <Button icon={<MdCheck />} disabled={!isDirty} loading={isLoading} type="submit">
               Хадгалах
            </Button>
         </div>
         {isUpdate && fetchLoad ? (
            <div className="loading">
               <Skeleton width="100%" height="40px" />
               <Skeleton width="100%" height="220px" />
            </div>
         ) : (
            <>
               <div className="row">
                  <TextInput
                     // label="Ангилалын нэр"
                     onlyInp
                     name="name"
                     control={control}
                     rules={{ required: 'Ангилалын нэр ээ оруулна уу' }}
                     placeholder="Ангилалын нэр..."
                  />

                  <Controller
                     name="published"
                     control={control}
                     rules={{ required: false }}
                     render={({ field }) => {
                        return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />;
                     }}
                  />
               </div>
               <Controller
                  name="image"
                  control={control}
                  rules={{ required: false }}
                  render={({ field }) => {
                     return (
                        <MediaInp
                           label="Ковер зураг"
                           width={'100%'}
                           value={{ url: field.value }}
                           onChange={(_, data) => field.onChange(data?.url ?? '')}
                        />
                     );
                  }}
               />
            </>
         )}

         {Object?.keys(pathinfo)?.length < 3 && (
            <div className="nested_par">
               {isUpdate && (
                  <div className="header">
                     <div className="self">
                        {parentCat.name} <HiMiniChevronRight />
                     </div>
                     <Button
                        onClick={() => selectAction({ isOpen: true, type: 'add' })}
                        loading={isLoading}
                        sizes="sm"
                        icon={<IoIosAdd />}
                        variant="secondary"
                     >
                        Дотор ангилал нэмэх
                     </Button>
                  </div>
               )}

               <ul className="child_list">
                  {dataOne?._source?.children?.map((item, ind) => {
                     return (
                        <li onClick={() => selectAction({ isOpen: true, type: 'edit', data: item })} key={ind} className="child_item">
                           {item._source?.name}
                        </li>
                     );
                  })}
               </ul>
            </div>
         )}

         <Dialog depth={1} open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent
               isLoading={isLoading}
               // modal={setConfirm}
               handle={() =>
                  mutate(
                     { method: 'delete' },
                     {
                        onSuccess: () => {
                           if (parentCat?.depth === 0) {
                              selectAction({ isCancel: true });
                              return;
                           }
                           NavLink(parentCat.depth - 1);
                        },
                     }
                  )
               }
            />
         </Dialog>
      </StyledCategory>
   );
};

export default CategoryAction;

const StyledCategory = styled.form`
   padding: 20px 30px;
   padding-top: 0;
   .nested_par {
      .child_list {
         padding: 20px 25px;
         .child_item {
            margin-bottom: 10px;
            padding: 4px;
            font-size: ${(props) => props.theme.fs3};
            color: ${(props) => props.theme.lightTextColor};
            cursor: pointer;
            &:hover {
               font-weight: ${(props) => props.theme.fontSemiBold};
               color: ${(props) => props.theme.textColor};
            }
            &::marker {
               font-size: 10px;
            }
         }
      }
      .header {
         display: flex;
         align-items: center;
         justify-content: space-between;
         padding-top: 25px;
         gap: 8px;
         .self {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: ${(props) => props.theme.fs2};
            color: ${(props) => props.theme.lightTextColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
            svg {
               font-size: 20px;
            }
         }
      }
   }
   .loading {
      display: flex;
      flex-direction: column;
      gap: 25px;
   }
   .row {
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
      gap: 25px;
      margin-bottom: 25px;
   }
   .button_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 0px 30px 0px;
      background-color: ${(props) => props.theme.boxBackground};
      // border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
   }
`;
