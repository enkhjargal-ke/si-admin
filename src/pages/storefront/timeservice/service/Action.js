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
import { Button, SelectInput, TextInput } from 'components/custom';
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
import SelectPolicy from '../component/SelectPolicy';
import ChooseData from '../component/ChooseData';
import SelectPrice from '../component/SelectPrice';
import ServiceOptions from '../component/ServiceOptions';
import WorkingHours from '../workschedule';
const initial = {
   name: 'dada',
   category: [],
   staffs: [],
   branches: [],
   rooms: [],
   service_options: [],
   booking_limit_type: 'unlimited',
   duration: 10,
   duration_measure: '',
   buffer_duration: 10,
   buffer_duration_measure: 'min',
   custom_interval_duration: 60,
   interval_measure: 'min',
   slot_time_type: 'based_duration',
   available_slots: 10,
   image: '',
   images: [],
   policy: {
      // name: '',
      // description: '',
      // terms_of_service: '',
      // must_check: false,
      // cancellation: '',
      // reschedule: '',
   },
   booking_form: {
      name: '',
      description: '',
      fields: [],
   },
   price: {
      price: 0,
      type: 'fixed',
      price_option_type: 'custom',
      price_option_label: '',
      price_options: [],
   },
   booking_request: 'auto',
   type: 'appointment',
};
const limitTypeOptions = Object.freeze([
   { value: 'limited', label: 'limited' },
   { value: 'unlimited', label: 'unlimited' },
]);
const bookingRequestOptions = Object.freeze([
   { value: 'auto', label: 'auto' },
   { value: 'manual', label: 'manual' },
]);
const slotTimeTypeOptions = Object.freeze([
   { value: 'based_duration', label: 'based_duration' },
   { value: 'custom_interval', label: 'custom_interval' },
]);
const durationMeasureOptions = Object.freeze([
   { value: 'min', label: 'min' },
   { value: 'hour', label: 'hour' },
   { value: 'day', label: 'day' },
]);
const typeOptions = Object.freeze([
   { value: 'appointment', label: 'appointment' },
   { value: 'event', label: 'event' },
   { value: 'course', label: 'course' },
   { value: 'rental', label: 'rental' },
   { value: 'class', label: 'class' },
   { value: 'other', label: 'other' },
]);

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
      setError,
      clearErrors,
      formState: { isDirty, errors },
   } = useForm({ defaultValues: initial });
   const service = watch();
   console.log(serviceid);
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
            // method: body.method,
            method: !isNew ? 'put' : 'post',
            url: `services${!isNew ? `/${serviceid}` : ``}`,
            body: body ?? {},
         }),
      onSuccess: () => {
         useReFetch(`${qKey.services}/search`);
         navigate(`/webspaces/${storeid}/timeservice/services`);
      },
   });
   const finalSubmit = (data) => {
      console.log(service.policy);
      // if(!service.policy.name){
      //    setError('policy', { message:true })
      //    setError('policy.name', { message:true })
      //    return
      // }
      console.log({ data });

      mutate(data);
   };
   return (
      <StyledServiceAction onSubmit={handleSubmit(finalSubmit)}>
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
               <WrapperBox>
                  <WorkingHours serviceid={serviceid} />
               </WrapperBox>

               <CollapseBox title="Үйлчилгээний төрөл" text={service?.type}>
                  <ChooseData name="type" control={control} optionsData={typeOptions} />
               </CollapseBox>
               <CollapseBox title="Booking limit type" text={service?.booking_limit_type}>
                  <ChooseData name="booking_limit_type" control={control} optionsData={limitTypeOptions} />
               </CollapseBox>
               <CollapseBox title="Service Options" isCollapsed={true}>
                  <ServiceOptions control={control} name="service_options" />
               </CollapseBox>
               <CollapseBox title="Booking request" text={service?.booking_request}>
                  <ChooseData name="booking_request" control={control} optionsData={bookingRequestOptions} />
               </CollapseBox>
               <CollapseBox
                  title="Үйлчилгээний дэлгэрэнгүй"
                  isCollapsed={true}
                  isError={Object.keys(errors).length !== 0}
                  clearErrors={clearErrors}
               >
                  <WrapperBox padding="24px">
                     <TextInput
                        name="name"
                        label="Нэр"
                        control={control}
                        rules={{ required: 'Үйлчилгээний нэр оруулна уу' }}
                        placeholder="Нэр"
                     />
                     <ImagesAction state={service} setValue={setValue} onChange={setValue} />
                     <div className="half">
                        <div className="half-item">
                           <TextInput
                              name="duration"
                              type="number"
                              label="Duration"
                              control={control}
                              rules={{ required: 'Duration' }}
                              placeholder="Duration..."
                              className="first"
                           />
                           <SelectInput
                              control={control}
                              name="duration_measure"
                              options={durationMeasureOptions}
                              label="Duration_measure"
                              rules={{ required: 'Duration_measure сонгоно уу' }}
                              className="second"
                           />
                        </div>
                     </div>
                     {service?.booking_limit_type === 'unlimited' && (
                        <div className="half">
                           <div className="half-item">
                              <TextInput
                                 name="custom_interval_duration"
                                 type="number"
                                 label="Custom_interval_duration"
                                 control={control}
                                 rules={{ required: 'Custom_interval_duration' }}
                                 placeholder="Custom_interval_duration..."
                                 className="first"
                              />
                              <SelectInput
                                 control={control}
                                 name="interval_measure"
                                 options={durationMeasureOptions}
                                 label="Interval_measure"
                                 rules={{ required: 'Interval_measure сонгоно уу' }}
                                 className="second"
                              />
                           </div>
                        </div>
                     )}

                     <div className="half">
                        <div className="half-item">
                           <TextInput
                              name="buffer_duration"
                              type="number"
                              label="Buffer_duration"
                              control={control}
                              rules={{ required: 'Buffer_duration' }}
                              placeholder="Buffer_duration..."
                              className="first"
                           />
                           <SelectInput
                              control={control}
                              name="buffer_duration_measure"
                              options={durationMeasureOptions}
                              label="Buffer_duration_measure"
                              rules={{ required: 'Buffer_duration_measure сонгоно уу' }}
                              className="second"
                           />
                        </div>
                     </div>
                  </WrapperBox>
                  <WrapperBox>
                     <TextInput
                        name="available_slots"
                        type="number"
                        label="Available_slots"
                        control={control}
                        rules={{ required: 'Available_slots' }}
                        placeholder="Available_slots..."
                     />
                  </WrapperBox>
                  <ChooseData
                     name="slot_time_type"
                     control={control}
                     optionsData={slotTimeTypeOptions}
                     title="Slot_time_type"
                     padding="0px"
                  />
               </CollapseBox>
               <CollapseBox title="Салбар, Өрөө" isCollapsed={true} padding="24px">
                  <SelectBranches control={control} name="branches" />
                  <SelectRooms control={control} name="rooms" branches={service?.branches} />
               </CollapseBox>
               <CollapseBox title="Үнэ" isCollapsed={true} padding="24px">
                  <SelectPrice control={control} name="price" />
               </CollapseBox>
               <CollapseBox title="Ажилтан" isCollapsed={true}>
                  <SelectStaffs control={control} name="staffs" />
               </CollapseBox>
               <CollapseBox title="Форм" isCollapsed={true} isError={Object.keys(errors).length !== 0} clearErrors={clearErrors}>
                  <SelectForm name="booking_form" control={control} data={service?.booking_form} />
               </CollapseBox>
               <CollapseBox title="Policy" isCollapsed={true} isError={Object.keys(errors).length !== 0} clearErrors={clearErrors}>
                  <SelectPolicy control={control} />
               </CollapseBox>
            </div>
            <div className="right_sector"></div>
         </div>
      </StyledServiceAction>
   );
};

export default Action;
const StyledServiceAction = styled.form`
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
         .half {
            display: flex;
            width: 70%;
            .half-item {
               gap: 20px;
               display: flex;
               width: 100%;
               .first {
                  width: 60%;
               }
               .second {
                  width: 40%;
               }
            }
         }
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
