import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, DatePicker, SelectInput, Table, TextInput } from 'components/custom';
import Sticky from 'components/custom/utils/Sticky';
import Header from 'components/layouts/Header';
import RouteHeader from 'components/RouteHeader';
import { addHours, format, formatISO9075, formatRFC3339 } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CiTrash } from 'react-icons/ci';
import { GoArrowLeft } from 'react-icons/go';
import { TfiCheck } from 'react-icons/tfi';
import { useNavigate, useParams } from 'react-router-dom';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import { WrapperBox } from 'utils/elements/Styles';
import request, { useReFetch } from 'utils/request';
import { mn } from 'date-fns/locale';
import { getDayName } from '../workschedule';

const initial = {
   start_date: '',
   end_date: '',
   service_id: '',
   service_options: [],
   interval_type: '',
};

const initialType = Object.freeze([
   { value: 'based_duration', label: 'based_duration' },
   { value: 'custom_interval', label: 'custom_interval' },
]);

const Action = () => {
   const navigate = useNavigate();
   const { slotid, storeid } = useParams();
   const isNew = slotid === 'new';
   const [confirm, setConfirm] = useState(false);
   const { handleSubmit, control, reset, watch, setValue, setError, clearErrors } = useForm({ defaultValues: initial });
   const slot = watch();
   const [serviceData, setServiceData] = useState();
   const [chekedData, setChekedData] = useState([]);
   const [workingSchedule, setWorkingSchedule] = useState([]);

   const { isFetching } = useQuery({
      enabled: !isNew,
      queryKey: [qKey.slot, slotid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/${slotid}`,
         }),
      onSuccess: (resdata) => {
         reset({ ...resdata?._source, id: resdata?._id });
      },
      onError: () => navigate(`/webspaces/${storeid}/timeservice/slot`),
   });
   const { mutate: mutateCheck, isLoading: isLoadingCheck } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: 'post',
            url: `slot/check/${serviceData?.booking_limit_type}`,
            body: body ?? {},
         }),
      onSuccess: (data) => {
         console.log(data);
         setChekedData(data);
         //  useReFetch(`${qKey.slot}/search`);
         //  navigate(`/webspaces/${storeid}/timeservice/slot`);
      },
   });
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.product,
            method: body.method,
            url: `slot/check/${serviceData?.booking_limit_type}`,
            body: body ?? {},
         }),
      onSuccess: () => {
         //  useReFetch(`${qKey.slot}/search`);
         navigate(`/webspaces/${storeid}/timeservice/slot`);
      },
   });
   const { isLoading: isLoadingService, data: serviceDatas } = useQuery({
      queryKey: [qKey.service],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `services/search`,
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
   });

   useEffect(() => {
      setServiceData(serviceDatas?.find((item) => item._id === slot.service_id)?._source);
      request({
         mainUrl: window.urls.product,
         url: `schedule/list`,
         method: 'post',
         body: {
            service_id: slot?.service_id,
         },
      }).then((resdata) => {
         const data = resdata.map((item) => item?._source);
         const dd = { ...weekday, ...Object.groupBy(data, (item) => item.week_day) };
         console.log(Object.entries(dd));
         setWorkingSchedule(Object.entries(dd));
      });
   }, [slot?.service_id]);

   const onSubmit = (data) => {
      console.log(data);
      // mutate({ data: data, method: isNew ? `post` : `put` });
   };
   console.log(serviceData?.booking_limit_type);
   const handleCheckForm = (data) => {
      console.log(data);
      mutateCheck(data);
   };
   return (
      <StyledAction>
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
                        { title: 'Slot', onClick: () => navigate(`/webspaces/${storeid}/timeservice/slot`) },
                        {
                           title: isNew ? 'Slot үүсгэх' : slot?.firstname + ' ' + slot?.lastname ?? '...',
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
               onClick={handleSubmit(onSubmit)}
            />
         </Sticky>

         <div className="parent">
            <WrapperBox padding="25px 25px">
               <div className="main_sectors">
                  <div className="left_side">
                     <div className="items">
                        <SelectInput
                           isLoading={isLoadingService}
                           name="service_id"
                           rules={{ required: 'Service сонгоно уу' }}
                           control={control}
                           label="Service"
                           //  isMulti
                           placeholder="Service"
                           options={serviceDatas?.map((el) => ({ id: el._id, ...el._source }))}
                           selectValue="id"
                           selectLabel="name"
                        />
                     </div>
                     <div className="items">
                        <div className="item">
                           <DatePicker
                              width="100%"
                              label="Эхлэх огноо"
                              name="start_date"
                              control={control}
                              rules={{ required: 'Эхлэх огноогоо оруулна уу' }}
                           />
                           <TextInput
                              label="Эхлэх цаг"
                              value={slot?.start_date ? format(addHours(slot.start_date, -8), 'HH:mm', { locale: mn }) : '00:00'}
                              onChange={(e, value) => {
                                 if (!slot?.start_date) {
                                    setError('start_date', { message: 'Эхлэх огноо оруулна уу' }, { shouldFocus: true });
                                    return;
                                 }
                                 const datetime = new Date(`${slot?.start_date?.split('T')[0]} ${value}`).toLocaleString('en-US', {
                                    hour12: false,
                                 });
                                 setValue('start_date', format(datetime, "yyyy-MM-dd'T'HH:mm'Z'", { locale: mn }));
                              }}
                              // width="100px"
                              type="time"
                           />
                        </div>
                        <div className="item">
                           <DatePicker
                              width="100%"
                              label="Дуусах огноо"
                              name="end_date"
                              control={control}
                              rules={{ required: 'Дуусах огноогоо оруулна уу' }}
                           />
                           <TextInput
                              label="Дуусах цаг"
                              value={slot?.end_date ? format(addHours(slot.end_date, -8), 'HH:mm', { locale: mn }) : '00:00'}
                              onChange={(e, value) => {
                                 if (!slot?.end_date) {
                                    setError('end_date', { message: 'Дуусах огноо оруулна уу' }, { shouldFocus: true });
                                    return;
                                 }
                                 clearErrors('end_date');
                                 const datetime = new Date(`${slot?.end_date?.split('T')[0]} ${value}`).toLocaleString('en-US', {
                                    hour12: false,
                                 });
                                 setValue('end_date', format(datetime, "yyyy-MM-dd'T'HH:mm'Z'", { locale: mn }));
                              }}
                              // width="100px"
                              type="time"
                           />
                        </div>
                     </div>
                     {serviceData?.booking_limit_type === 'limited' && (
                        <div className="items">
                           <div className="item">
                              <TextInput
                                 control={control}
                                 name="total_slot"
                                 rules={{
                                    required: 'Total Slot оруулна уу',
                                 }}
                                 type="number"
                                 placeholder="Total Slot"
                                 label="Total Slot"
                                 // width="100px"
                              />
                           </div>
                        </div>
                     )}
                     <div className="items">
                        <div className="item">
                           <SelectInput
                              name="interval_type"
                              rules={{ required: 'Type сонгоно уу' }}
                              control={control}
                              label="Type"
                              //  isMulti
                              placeholder="Type"
                              options={initialType}
                              selectValue="value"
                              selectLabel="label"
                           />
                        </div>
                        {slot?.interval_type === 'custom_interval' && (
                           <div className="item">
                              <TextInput
                                 control={control}
                                 name="interval_duration_minute"
                                 type="number"
                                 placeholder="Interval Duration"
                                 label="Interval Duration"
                                 // width="100px"
                              />
                           </div>
                        )}
                     </div>

                     <div className="check">
                        <Button isLoading={isLoadingCheck} onClick={handleSubmit(handleCheckForm)} className="main">
                           Шалгах
                        </Button>
                     </div>

                     <div className="table">
                        <Table loading={isLoadingCheck} columns={columnDef} data={chekedData} hidePagination hideHead />
                     </div>
                  </div>
                  <div className="right_side">
                     <Table columns={columnDefSchedule} data={workingSchedule} hidePagination hideHead />
                  </div>
               </div>
            </WrapperBox>
         </div>
      </StyledAction>
   );
};

export default Action;
const StyledAction = styled.div`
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
            grid-column: span 8 / auto;
            flex-direction: column;
            .items {
               width: 100%;
               display: flex;
               gap: 50px;
               .item {
                  width: 50%;
                  display: flex;
                  gap: 10px;
               }
            }
            .check {
               display: flex;
               justify-content: flex-end;
            }
         }
         .right_side {
            display: flex;
            flex-direction: column;
            grid-column: span 4 / auto;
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
      accessorKey: 'date',
      size: 300,
   },
];
const columnDefSchedule = [
   {
      header: 'Өдөр',
      accessorKey: '0',
      cell: ({ row, getValue }) => {
         return (
            <StyledCont>
               <span>{getDayName(parseInt(getValue()))}</span>
            </StyledCont>
         );
      },
   },
   {
      header: 'Ажиллах хуваарь',
      accessorKey: '1',
      // size: 20,
      cell: ({ row, getValue }) => {
         return (
            <StyledCont>
               {getValue().length === 0
                  ? 'Ажиллахгүй'
                  : getValue().map((item, index) => (
                       <div key={index} className="box">
                          {`${item.start} - ${item.end}`}
                       </div>
                    ))}
            </StyledCont>
         );
      },
   },
];
const StyledCont = styled.div`
   display: flex;
   flex-direction: column;
   gap: 10px;
   .box {
      padding: 10px;
      background: #e7f0ff;
      border-radius: 4px;
   }
`;
const StyledIndex = styled.div`
   font-weight: ${(props) => props.theme.fontSemiBold};
   color: ${(props) => props.theme.lightTextColor};
`;
const weekday = {
   0: [],
   1: [],
   2: [],
   3: [],
   4: [],
   5: [],
   6: [],
};
