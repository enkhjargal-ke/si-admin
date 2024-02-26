import { useMutation, useQuery } from '@tanstack/react-query';
import Sticky from 'components/custom/utils/Sticky';
import Header from 'components/layouts/Header';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
import RouteHeader from 'components/RouteHeader';
import { Button, Checkbox, Dialog, SelectInput, TextInput } from 'components/custom';
import { CiTrash } from 'react-icons/ci';
import { TfiCheck } from 'react-icons/tfi';
import { GoArrowLeft } from 'react-icons/go';
import SelectForm from '../component/SelectForm';
import { WrapperBox } from 'utils/elements/Styles';
import ImagesAction from 'pages/storefront/products/container/ImagesAction';
import SelectBranches from '../component/SelectBranches';
import SelectRooms from '../component/SelectRooms';
import SelectStaffs from '../component/SelectStaffs';
import SelectPolicy from '../component/SelectPolicy';
// import ChooseData from '../component/ChooseData';
import SelectPrice from '../component/SelectPrice';
import ServiceOptions from '../component/ServiceOptions';
import WorkingHours from '../workschedule';
import Accordning from 'components/custom/Accordning';
import { CommaToPrice } from 'utils/CellRenders';
import DeleteContent from 'components/DeleteContent';
const initial = {
   name: '',
   category: [],
   staff_ids: [],
   branches: [],
   rooms: [],
   service_options: [],
   booking_limit_type: 'limited',
   duration: 60,
   duration_measure: 'min',
   buffer_duration: 10,
   buffer_duration_measure: 'min',

   //ustgah eseh
   // custom_interval_duration: 60,
   // interval_measure: 'min',

   image: '',
   images: [],
   policy: {
      name: '',
      description: '',
      terms_of_service: '',
      must_check: false,
      cancellation: 'flexible',
      reschedule: 'flexible',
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
   { value: 'limited', label: 'Хязгаартай' },
   { value: 'unlimited', label: 'Хязгааргүй' },
]);
const bookingRequestOptions = Object.freeze([
   { value: 'auto', label: 'auto' },
   { value: 'manual', label: 'manual' },
]);
// const slotTimeTypeOptions = Object.freeze([
//    { value: 'based_duration', label: 'based_duration' },
//    { value: 'custom_interval', label: 'custom_interval' },
// ]);
const durationMeasureOptions = Object.freeze([
   { value: 'min', label: 'минут' },
   { value: 'hour', label: 'цаг' },
   { value: 'day', label: 'өдөр' },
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
   const { handleSubmit, control, reset, watch, setValue } = useForm({ defaultValues: initial });
   const service = watch();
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
   const [accordions, setAccordions] = useState({
      data: { service: 'value-0', branches: 'value-0', form: 'value-0', policy: 'value-0' },
      event: null,
   });

   useEffect(() => {
      if (accordions.event) {
         handleSubmit((data) =>
            mutate({ data: { ...data, price: { ...data.price, price: CommaToPrice(data?.price?.price) } }, method: isNew ? `post` : `put` })
         )(accordions.event);
      }
   }, [accordions]);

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
         navigate(`/webspaces/${storeid}/timeservice/service`);
      },
   });

   const finalSubmit = (event) => {
      let cusdata = {};
      for (const key in accordions?.data) {
         cusdata[key] = accordions?.data[key];
         if (accordions?.data[key] === '') {
            cusdata[key] = 'value-0';
         }
      }
      setAccordions({ event: event, data: cusdata });
   };

   return (
      <StyledServiceAction
         onSubmit={(e) => {
            e.stopPropagation();
            finalSubmit(e);
         }}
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
               <Accordning
                  defaultValue={'0'}
                  className="service_items"
                  padding="0"
                  opions={[
                     {
                        title: <div className="">Үйлчилгээний төрөл</div>,
                        content: (
                           <Content>
                              <div className="accord_wrapper">
                                 {typeOptions.map((item, index) => (
                                    <div key={index}>
                                       <Checkbox
                                          onChange={() => setValue('type', item.value)}
                                          label={item.label}
                                          checked={service?.type === item.value}
                                       ></Checkbox>
                                    </div>
                                 ))}
                              </div>
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />

               <Accordning
                  defaultValue={'0'}
                  className="service_items"
                  padding=""
                  opions={[
                     {
                        title: <div className="">Захиалгын төрөл</div>,
                        content: (
                           <Content>
                              <div className="accord_wrapper">
                                 {limitTypeOptions.map((item, index) => (
                                    <div key={index}>
                                       <Checkbox
                                          onChange={() => setValue('booking_limit_type', item.value)}
                                          label={item.label}
                                          checked={service?.booking_limit_type === item.value}
                                       ></Checkbox>
                                    </div>
                                 ))}
                              </div>
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />
               <Accordning
                  defaultValue={'0'}
                  className="service_items"
                  padding="0"
                  opions={[
                     {
                        title: <div className="">Захиалгын хүсэлт</div>,
                        content: (
                           <Content>
                              <div className="accord_wrapper">
                                 {bookingRequestOptions.map((item, index) => (
                                    <div key={index}>
                                       <Checkbox
                                          onChange={() => setValue('booking_request', item.value)}
                                          label={item.label}
                                          checked={service?.booking_request === item.value}
                                       ></Checkbox>
                                    </div>
                                 ))}
                              </div>
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />
               <Accordning
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  value={accordions?.data?.service}
                  onValueChange={(value) => {
                     setAccordions((prev) => ({ event: null, data: { ...prev.data, service: value } }));
                  }}
                  opions={[
                     {
                        title: <div className="">Үйлчилгээний дэлгэрэнгүй</div>,
                        content: (
                           <Content>
                              <TextInput
                                 autoFocus={true}
                                 name="name"
                                 label="Үйлчилгээний нэр"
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
                                       label="Үргэлжлэх хугацаа"
                                       control={control}
                                       rules={{ required: 'Үргэлжлэх хугацаа' }}
                                       placeholder="Үргэлжлэх хугацаа..."
                                       className="first"
                                    />
                                    <SelectInput
                                       control={control}
                                       isClearable={false}
                                       name="duration_measure"
                                       options={durationMeasureOptions}
                                       label="Хэмжүүр"
                                       rules={{ required: 'Хэмжүүр сонгоно уу' }}
                                       className="second"
                                    />
                                 </div>
                              </div>

                              <div className="half">
                                 <div className="half-item">
                                    <TextInput
                                       name="buffer_duration"
                                       type="number"
                                       label="Хоорондын зай"
                                       control={control}
                                       rules={{ required: 'Хоорондын зай оруулна уу' }}
                                       placeholder="'Хоорондын зай..."
                                       className="first"
                                    />
                                    <SelectInput
                                       control={control}
                                       name="buffer_duration_measure"
                                       isClearable={false}
                                       options={durationMeasureOptions}
                                       label="Хэмжүүр"
                                       rules={{ required: 'Хэмжүүр сонгоно уу' }}
                                       className="second"
                                    />
                                 </div>
                              </div>
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />
               <Accordning
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  value={accordions?.data?.branches}
                  onValueChange={(value) => {
                     setAccordions((prev) => ({ event: null, data: { ...prev.data, branches: value } }));
                  }}
                  opions={[
                     {
                        title: <div className="">Салбар, Өрөө</div>,
                        content: (
                           <Content padding="0px">
                              <SelectBranches control={control} multiple name="branches" padding={'24px'} />
                              <SelectRooms control={control} name="rooms" multiple branches={service?.branches} padding={'24px'} />
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />

               <Accordning
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  opions={[
                     {
                        title: <div className="">Үйлчилгээний төрөл</div>,
                        content: (
                           <Content padding="0px">
                              <ServiceOptions
                                 control={control}
                                 name="service_options"
                                 branches={service?.branches}
                                 rooms={service?.rooms}
                              />
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />

               <Accordning
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  opions={[
                     {
                        title: <div className="">Үнэ</div>,
                        content: (
                           <Content padding="0px">
                              <SelectPrice control={control} name="price" data={service?.price} />
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />

               <Accordning
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  opions={[
                     {
                        title: <div className="">Ажилтан</div>,
                        content: (
                           <Content padding="0px">
                              <SelectStaffs control={control} name="staffs" />
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />
               <Accordning
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  value={accordions?.data?.form}
                  onValueChange={(value) => {
                     setAccordions((prev) => ({ event: null, data: { ...prev.data, form: value } }));
                  }}
                  opions={[
                     {
                        title: <div className="">Форм</div>,
                        content: (
                           <Content padding="0px">
                              <SelectForm name="booking_form" control={control} data={service?.booking_form} />
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />
               <Accordning
                  defaultValue={0}
                  className="service_items"
                  padding="0"
                  value={accordions?.data?.policy}
                  onValueChange={(value) => {
                     setAccordions((prev) => ({ event: null, data: { ...prev.data, policy: value } }));
                  }}
                  opions={[
                     {
                        title: <div className="">Нууцлалын бодлого</div>,
                        content: (
                           <Content padding="0px">
                              <SelectPolicy control={control} />
                           </Content>
                        ),
                     },
                  ]}
                  withBorder
               />
            </div>
            <div className="right_sector">
               {!isNew && (
                  <>
                     <WrapperBox padding="0px">
                        <WorkingHours serviceid={serviceid} />
                     </WrapperBox>
                  </>
               )}
            </div>
         </div>
         <Dialog open={confirm} onCancel={() => setConfirm(false)}>
            <DeleteContent isLoading={isLoading} modal={setConfirm} handle={() => mutate({ method: 'delete' })} />
         </Dialog>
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
   // .service_items {

   // }
`;
const Content = styled.div`
   padding: ${(props) => props.padding ?? '24px'};
   background: #fff;
   .accord_wrapper {
      display: flex;
      flex-direction: column;
      gap: 10px;
   }
`;
