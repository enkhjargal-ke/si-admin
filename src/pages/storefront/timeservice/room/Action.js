import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, Dialog, SelectInput, Skeleton, TextInput } from 'components/custom';
import DeleteContent from 'components/DeleteContent';
import ImagesAction from 'pages/storefront/products/container/ImagesAction';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CiTrash } from 'react-icons/ci';
import { MdCheck } from 'react-icons/md';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import { WrapperBox } from 'utils/elements/Styles';
import request, { useReFetch } from 'utils/request';

// const defPag = { page: 1, pageSize: 10 };
const initial = { name: '', description: '', branch: '', image: '', images: [] };

const Action = ({ setSelect, select, branch }) => {
   const isUpdate = select?.type !== 'add';
   const [confirm, setConfirm] = useState(false);
   //  const [pagination, setPagination] = useState(defPag);
   const { handleSubmit, control, reset, watch, setValue } = useForm({ defaultValues: initial });
   const room = watch();
   useEffect(() => {
      if (!isUpdate) {
         reset({ ...initial, branch: branch !== 'new' ? branch : '' });
      }
   }, [select?.type]);

   const { isLoading: fetchLoad } = useQuery({
      enabled: Boolean(select?.data?.id),
      queryKey: [`${qKey.room}/${select?.data?.id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `room/${select?.data?.id}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id });
         //  setHeadNav({ paths: resdata?._source?.parents, parentId: resdata?._source?.parentId });
      },
   });

   const { isLoading: isLoadingBranch, data: branchData } = useQuery({
      queryKey: [qKey.branch],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `branch/list`,
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
   });

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: isUpdate ? body.method ?? 'put' : 'post',
            url: `room${isUpdate ? `/${select.data.id}` : ``}`,
            body: isUpdate ? body : { ...body },
         }),
      onSuccess: () => {
         useReFetch(`${qKey.room}/search`);
         setConfirm(false);
         setSelect((prev) => {
            return { ...prev, isOpen: false };
         });
      },
   });

   return (
      <StyledRoomAction
         onSubmit={(e) => {
            e.stopPropagation();
            handleSubmit((data) => mutate(data))(e);
         }}
      >
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="25px 25px">
                  <div className="button_header">
                     {select?.data?.id ? (
                        <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                           Устгах
                        </Button>
                     ) : (
                        <div />
                     )}
                     <Button icon={<MdCheck />} loading={isLoading} type="submit">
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
                        <TextInput
                           name="name"
                           label="Өрөөний нэр"
                           control={control}
                           rules={{ required: 'Өрөөний нэр ээ оруулна уу' }}
                           placeholder="Өрөөний нэр..."
                        />

                        <ImagesAction state={room} setValue={setValue} onChange={setValue} />
                        <TextInput
                           name="description"
                           label="Тайлбар"
                           control={control}
                           //  rules={{ required: 'Тайлбар ээ оруулна уу' }}
                           placeholder="Тайлбар..."
                        />
                        {!branch && (
                           <SelectInput
                              isLoading={isLoadingBranch}
                              name="branch"
                              rules={{ required: 'Салбар сонгоно уу' }}
                              control={control}
                              label="Салбар"
                              isClearable={false}
                              //  isMulti
                              placeholder="Салбар"
                              options={branchData?.map((el) => ({ id: el._id, ...el._source }))}
                              selectValue="id"
                              selectLabel="name"
                           />
                        )}
                     </>
                  )}
               </WrapperBox>
            </div>
         </div>
         <Dialog open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
      </StyledRoomAction>
   );
};

export default Action;

const StyledRoomAction = styled.form`
   margin-bottom: 80px;
   .parent {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: ${(props) => props.theme.cardsGap}px;
      .main_sectors {
         grid-column: span 12 / auto;
         display: flex;
         flex-direction: column;
         gap: ${(props) => props.theme.cardsGap}px;
      }
      .button_header {
         display: flex;
         align-items: center;
         justify-content: space-between;
         padding: 20px 0px 30px 0px;
         background-color: ${(props) => props.theme.boxBackground};
         // border-bottom:1px solid ${(props) => props.theme.sectionBorderColor};
      }
   }
   .select_type {
      border-bottom: 1px solid ${(props) => props.theme.borderColor};
      // background-color: ${(props) => props.theme.bgHover};
      margin-bottom: 25px;
      padding: 20px 30px;
      .parent_label {
         display: flex;
         align-items: center;
         gap: 12px;
         font-size: ${(props) => props.theme.fs2};
         margin-bottom: 16px;
      }
      .select_section {
         display: grid;
         grid-template-columns: 1fr 1fr;
         grid-gap: 15px;
      }
   }
`;
