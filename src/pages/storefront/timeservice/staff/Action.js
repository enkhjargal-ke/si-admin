import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, Dialog, SelectInput, TextInput } from 'components/custom';
import Sticky from 'components/custom/utils/Sticky';
import DeleteContent from 'components/DeleteContent';
import Header from 'components/layouts/Header';
import RouteHeader from 'components/RouteHeader';
import MediaInp from 'pages/storefront/content/components/MediaInp';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { CiTrash } from 'react-icons/ci';
import { GoArrowLeft } from 'react-icons/go';
import { TfiCheck } from 'react-icons/tfi';
import { useNavigate, useParams } from 'react-router-dom';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import { WrapperBox } from 'utils/elements/Styles';
import request, { useReFetch } from 'utils/request';

const initial = {
   firstname: '',
   lastname: '',
   username: '',
   email: '',
   phone: '',
   image: '',
   branch_id: '',
};
const Action = () => {
   const navigate = useNavigate();
   const { staffid, storeid } = useParams();
   const isNew = staffid === 'new';
   const [confirm, setConfirm] = useState(false);
   const { handleSubmit, control, reset, watch } = useForm({ defaultValues: initial });
   const staff = watch();
   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.staff, staffid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `staff/${staffid}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id });
      },
      onError: () => navigate(`/webspaces/${storeid}/timeservice/staff`),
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

   console.log(branchData);
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `staff${!isNew ? `/${staffid}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(`${qKey.staff}/search`);
         navigate(`/webspaces/${storeid}/timeservice/staff`);
      },
   });
   const onSubmit = (data) => {
      console.log(data);
      mutate({ data: data, method: isNew ? `post` : `put` });
   };
   return (
      <StyledStaffAction onSubmit={handleSubmit(onSubmit)}>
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
                        { title: 'Ажилтан', onClick: () => navigate(`/webspaces/${storeid}/timeservice/staff`) },
                        {
                           title: isNew ? 'Ажилтан үүсгэх' : staff?.firstname + ' ' + staff?.lastname ?? '...',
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
                     <Button icon={<GoArrowLeft />} onClick={() => navigate(`/webspaces/${storeid}/timeservice/staff`)} variant="secondary">
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>
         <div className="parent">
            <WrapperBox padding="25px 25px">
               <div className="main_sectors">
                  <div className="left_side">
                     <Controller
                        name="image"
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => {
                           {
                              console.log(field);
                           }
                           return (
                              <MediaInp
                                 label="Зураг"
                                 width={'100%'}
                                 value={{ url: field.value }}
                                 onChange={(_, data) => field.onChange(data?.url ?? '')}
                              />
                           );
                        }}
                     />
                  </div>
                  <div className="right_side">
                     <div className="half">
                        <TextInput
                           name="firstname"
                           label="Овог"
                           control={control}
                           rules={{ required: 'Овог оруулна уу' }}
                           placeholder="Овог..."
                        />

                        <TextInput
                           name="lastname"
                           label="Нэр"
                           control={control}
                           rules={{ required: 'Нэр ээ оруулна уу' }}
                           placeholder="Нэр..."
                        />
                     </div>
                     <TextInput
                        name="username"
                        label="Хэрэглэгчийн нэр"
                        control={control}
                        rules={{ required: 'Хэрэглэгчийн нэр ээ оруулна уу' }}
                        placeholder="Хэрэглэгчийн нэр..."
                     />
                     <TextInput
                        name="email"
                        label="И-мэйл"
                        control={control}
                        rules={{ required: 'И-мэйл хаяг аа оруулна уу' }}
                        placeholder="И-мэйл..."
                     />
                     <TextInput
                        name="phone"
                        label="Утасны дугаар"
                        control={control}
                        rules={{ required: 'Утасны дугаар аа оруулна уу' }}
                        placeholder="Утасны дугаар..."
                     />
                     <SelectInput
                        name="branch_id"
                        rules={{ required: 'Салбар сонгоно уу' }}
                        control={control}
                        label="Салбар"
                        // isMulti
                        placeholder="Салбар"
                        options={branchData?.map((el) => ({ id: el._id, ...el._source }))}
                        selectValue="id"
                        selectLabel="name"
                     />
                  </div>
               </div>
            </WrapperBox>
            {/* <div className="right_sector">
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
            </div> */}
         </div>
         <Dialog open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
      </StyledStaffAction>
   );
};

export default Action;

const StyledStaffAction = styled.form`
   margin-bottom: 80px;
   .parent {
      width: 100%;
      //   display: grid;
      //   grid-template-columns: repeat(12, 1fr);
      gap: ${(props) => props.theme.cardsGap}px;
      .main_sectors {
         width: 100%;
         display: grid;
         grid-template-columns: repeat(12, 1fr);
         flex-direction: column;
         gap: ${(props) => props.theme.cardsGap}px;
         .left_side {
            display: flex;
            flex-direction: column;
            grid-column: span 4 / auto;
         }
         .right_side {
            display: flex;
            flex-direction: column;
            grid-column: span 8 / auto;
            .half {
               display: flex;
               gap: 20px;
               flex: 50%;
            }
         }
      }
      //   .right_sector {
      //      grid-column: span 4 / auto;
      //      display: flex;
      //      flex-direction: column;
      //      gap: 25px;
      //   }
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
