import { useMutation, useQuery } from '@tanstack/react-query';
import Sticky from 'components/custom/utils/Sticky';
import Header from 'components/layouts/Header';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
import RouteHeader from 'components/RouteHeader';
import { Button, TextInput } from 'components/custom';
import { CiTrash } from 'react-icons/ci';
import { TfiCheck } from 'react-icons/tfi';
import { GoArrowLeft } from 'react-icons/go';
import SelectForm from '../component/SelectForm';
import { WrapperBox } from 'utils/elements/Styles';
import CollapseBox from '../component/CollapseBox';
import ServiceType from '../component/ServiceType';
import ImagesAction from 'pages/storefront/products/container/ImagesAction';
import SelectData from '../component/SelectData';
import SelectBranches from '../component/SelectBranches';
import SelectRooms from '../component/SelectRooms';
import SelectStaffs from '../component/SelectStaffs';
const initial = {
   name: '',
   category: [],
   staffs: [],
   branches: [],
   rooms: [],
   service_options: [],
   booking_limit_type: '',
   duration: '',
   duration_measure: '',
   buffer_duration: '',
   buffer_duration_measure: '',
   custom_interval_duration: 60,
   interval_measure: '',
   slot_time_type: '',
   available_slots: 10,
   image: '',
   images: [],
   policy: {
      name: '',
      description: '',
      terms_of_service: '',
      must_check: true,
      cancellation: '',
      reschedule: '',
   },
   booking_form: {
      name: '',
      description: '',
      fields: [],
   },
   price: '',
   booking_request: '',
   type: '',
};

const Action = () => {
   const navigate = useNavigate();
   const { serviceid, storeid } = useParams();
   const isNew = serviceid === 'new';
   const [confirm, setConfirm] = useState(false);
   //  const [pagination, setPagination] = useState(defPag);
   const {
      handleSubmit,
      control,
      reset,
      watch,
      setValue,
      formState: { isDirty },
   } = useForm({ defaultValues: initial });
   const service = watch();
   console.log(service);
   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.services, serviceid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `services/${serviceid}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id });
      },
      onError: () => navigate(`/webspaces/${storeid}/timeservice/service`),
   });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `services${!isNew ? `/${serviceid}` : ``}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(`${qKey.services}/search`);
         navigate(`/webspaces/${storeid}/timeservice`);
      },
   });
   return (
      <StyledServiceAction
      //  onSubmit={(e) => {
      //     e.stopPropagation();
      //     handleSubmit((data) => mutate(data))(e);
      //  }}
      >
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
                        { title: 'Үйлчилгээ', onClick: () => navigate(`/webspaces/${storeid}/timeservice/service`) },
                        {
                           title: isNew ? 'Үйлчилгээ үүсгэх' : service?.name ?? '...',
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
                     <Button
                        icon={<GoArrowLeft />}
                        onClick={() => navigate(`/webspaces/${storeid}/timeservice/service`)}
                        variant="secondary"
                     >
                        Болих
                     </Button>
                  </>
               }
            />
         </Sticky>

         <div className="parent">
            <div className="main_sectors">
               <CollapseBox title="Үйлчилгээний төрөл" text={service?.type}>
                  <ServiceType control={control}></ServiceType>
               </CollapseBox>
               <CollapseBox title="Үйлчилгээний дэлгэрэнгүй" isCollapsed={true} padding="24px">
                  <TextInput
                     name="name"
                     label="Нэр"
                     control={control}
                     rules={{ required: 'Үйлчилгээний нэр оруулна уу' }}
                     placeholder="Нэр"
                  />
                  <ImagesAction state={service} setValue={setValue} onChange={setValue} />
               </CollapseBox>
               <CollapseBox title="Салбар, Өрөө" isCollapsed={true} padding="24px">
                  <SelectBranches control={control} name="branches" />
                  <SelectRooms control={control} name="rooms" branches={service?.branches} />
               </CollapseBox>
               <CollapseBox title="Ажилтан" isCollapsed={true} >
                  <SelectStaffs control={control} name="staffs" />
               </CollapseBox>
               <SelectForm name="booking_form" data={service?.booking_form} setValue={setValue} />
            </div>
            <div className="right_sector"></div>
         </div>
      </StyledServiceAction>
   );
};

export default Action;
const StyledServiceAction = styled.div`
   margin-bottom: 80px;
   .service-body {
      display: flex;
      flex-direction: column;
      gap: 24px;
   }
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
