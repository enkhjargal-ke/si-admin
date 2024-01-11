import { useMutation, useQuery } from '@tanstack/react-query';
import Sticky from 'components/custom/utils/Sticky';
import Header from 'components/layouts/Header';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
import { TfiCheck } from 'react-icons/tfi';
import RouteHeader from 'components/RouteHeader';
import { Button, Dialog, Switch, Table, TextInput } from 'components/custom';
import { CiTrash } from 'react-icons/ci';
import { GoArrowLeft } from 'react-icons/go';
import { WrapperBox } from 'utils/elements/Styles';
import ImagesAction from 'pages/storefront/products/container/ImagesAction';
import DeleteContent from 'components/DeleteContent';
import { CardTitle } from 'pages/storefront/products/ProductAction';
import Room from '../room';

const initial = {
   name: '',
   description: '',
   address: '',
   phone: '',
   email: '',
   latitude: '',
   longitude: '',
   is_open: true,
   image: '',
   images: [],
};
const Action = () => {
   const navigate = useNavigate();
   const { branchid, storeid } = useParams();
   const isNew = branchid === 'new';
   const [confirm, setConfirm] = useState(false);
   const { handleSubmit, control, reset, setValue, watch } = useForm({ defaultValues: initial });
   const branch = watch();

   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.branch, branchid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `branch/${branchid}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id });
      },
      onError: () => navigate(`/webspaces/${storeid}/timeservice`),
   });

   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `branch${!isNew ? `/${branchid}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(`${qKey.branch}/search`);
         navigate(`/webspaces/${storeid}/timeservice`);
      },
   });
   const onSubmit = (data) => {
      mutate({ data: data, method: isNew ? `post` : `put` });
   };
   return (
      <StyledBranchAction onSubmit={handleSubmit(onSubmit)}>
         <Sticky stuckClasses="inscroll_header">
            <Header
               initialLoad={isFetching}
               isLoading={isLoading}
               className="header_v2"
               htmlType="submit"
               Icon={isNew ? null : TfiCheck}
               title={
                  <RouteHeader
                     height="auto"
                     data={[
                        { title: 'Салбар', onClick: () => navigate(`/webspaces/${storeid}/timeservice`) },
                        {
                           title: isNew ? 'Салбар үүсгэх' : branch?.name ?? '...',
                           isActive: true,
                        },
                     ]}
                  />
               }
               btntext="Хадгалах"
               headAction={
                  <>
                     {!isNew ? (
                        <Button onClick={() => setConfirm(true)} icon={<CiTrash />} danger>
                           Устгах
                        </Button>
                     ) : (
                        <div />
                     )}
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/timeservice`)} variant="secondary">
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>
         <div className="parent">
            <div className="main_sectors">
               <WrapperBox padding="25px 25px">
                  <TextInput
                     name="name"
                     label="Салбарын нэр"
                     control={control}
                     rules={{ required: 'Салбарын нэр ээ оруулна уу' }}
                     placeholder="Салбарын нэр..."
                  />

                  <ImagesAction state={branch} setValue={setValue} onChange={setValue} />
                  <TextInput
                     name="description"
                     label="Тайлбар"
                     control={control}
                     //  rules={{ required: 'Тайлбар ээ оруулна уу' }}
                     placeholder="Тайлбар..."
                  />
                  <TextInput
                     name="address"
                     label="Хаяг"
                     control={control}
                     //  rules={{ required: 'Хаяг ээ оруулна уу' }}
                     placeholder="Хаяг..."
                  />
                  <TextInput
                     name="phone"
                     label="Утасны дугаар"
                     control={control}
                     //  rules={{ required: 'Утасны дугаар аа оруулна уу' }}
                     placeholder="Утасны дугаар..."
                  />

                  <TextInput
                     name="email"
                     label="И-мэйл"
                     control={control}
                     rules={{ required: 'И-мэйл ээ оруулна уу' }}
                     placeholder="И-мэйл..."
                  />
                  <TextInput
                     name="latitude"
                     label="Өргөрөг"
                     control={control}
                     //  rules={{ required: 'Өргөрөг ээ оруулна уу' }}
                     placeholder="Өргөрөг..."
                  />
                  <TextInput
                     name="longitude"
                     label="Уртраг"
                     control={control}
                     //  rules={{ required: 'Уртраг ээ оруулна уу' }}
                     placeholder="Уртраг..."
                  />
               </WrapperBox>
            </div>
            <div className="right_sector">
               <WrapperBox padding="25px">
                  <Controller
                     name="is_open"
                     control={control}
                     rules={{ required: false }}
                     render={({ field }) => {
                        return <Switch checked={field.value} onChange={(e) => field.onChange(e)} label="Нээлттэй эсэх" />;
                     }}
                  />
               </WrapperBox>
               <WrapperBox padding="25px">
                  <Room branchid={branchid} />
               </WrapperBox>
            </div>
         </div>
         <Dialog open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
      </StyledBranchAction>
   );
};

export default Action;

const StyledBranchAction = styled.form`
   margin-bottom: 80px;
   .parent {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: ${(props) => props.theme.cardsGap}px;
      .main_sectors {
         grid-column: span 8 / auto;
         display: flex;
         flex-direction: column;
         gap: ${(props) => props.theme.cardsGap}px;
      }
      .right_sector {
         grid-column: span 4 / auto;
         display: flex;
         flex-direction: column;
         gap: 25px;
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
