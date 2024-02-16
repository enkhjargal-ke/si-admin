import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, Checkbox, DatePicker, SelectInput, Table, TextInput } from 'components/custom';
import Sticky from 'components/custom/utils/Sticky';
import Header from 'components/layouts/Header';
import RouteHeader from 'components/RouteHeader';
import { addMinutes, format, formatISO } from 'date-fns';
import React, { useEffect, useRef, useState } from 'react';
import { useController, useForm } from 'react-hook-form';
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
import SelectBranches from '../component/SelectBranches';
import SelectRooms from '../component/SelectRooms';
import { holder } from 'pages/storefront/products';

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
   const checkedDataWrapperRef = useRef();
   const { handleSubmit, control, reset, watch, setValue, setError, clearErrors, unregister } = useForm({ defaultValues: initial });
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
            url: `slot/${serviceData?.booking_limit_type}`,
            body: body.data ?? {},
         }),
      onSuccess: () => {
         useReFetch(`${qKey.slot}/${serviceData?.booking_limit_type}/list`);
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
      if (slot?.service_id) {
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
            setWorkingSchedule(Object.entries(dd));
         });
      }
   }, [slot?.service_id]);
   useEffect(() => {
      if (slot?.interval_type === 'based_duration') {
         unregister('interval_duration_minute');
      }
   }, [slot?.interval_type]);

   const onSubmit = (data) => {
      console.log(data);
      mutate({ data: data, method: isNew ? `post` : `put` });
   };
   const handleCheckForm = (data) => {
      mutateCheck(data);
      checkedDataWrapperRef.current.focus();
   };
   console.log(serviceData);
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
            <div className="main_sectors">
               <div className="left_side">
                  <WrapperBox padding="25px 25px">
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
                              value={slot?.start_date ? format(slot.start_date, 'HH:mm', { locale: mn }) : '00:00'}
                              onChange={(e, value) => {
                                 if (!slot?.start_date) {
                                    setError('start_date', { message: 'Эхлэх огноо оруулна уу' }, { shouldFocus: true });
                                    return;
                                 }
                                 setValue(
                                    'start_date',
                                    formatISO(new Date(`${slot?.start_date?.split('T')[0]} ${value}`), "yyyy-MM-dd'T'HH:mm:ss'Z'")
                                 );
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
                              value={slot?.end_date ? format(slot.end_date, 'HH:mm', { locale: mn }) : '00:00'}
                              onChange={(e, value) => {
                                 if (!slot?.end_date) {
                                    setError('end_date', { message: 'Дуусах огноо оруулна уу' }, { shouldFocus: true });
                                    return;
                                 }
                                 clearErrors('end_date');
                                 setValue(
                                    'end_date',
                                    formatISO(new Date(`${slot?.end_date?.split('T')[0]} ${value}`), "yyyy-MM-dd'T'HH:mm:ss'Z'")
                                 );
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
                     <div className="items">
                        <SelectBranches control={control} name="branch_id" />
                        {/* <SelectBox control={control} name="branch_id"></SelectBox> */}
                        {/* <SelectBranch control={control} name="branch_id" branches={serviceData?.branches} /> */}
                     </div>
                     <div className="items">
                        <SelectRooms control={control} name="room_id" branches={slot?.branch_id} />
                     </div>

                     <div className="check">
                        <Button loading={isLoadingCheck} onClick={handleSubmit(handleCheckForm)} className="main">
                           Шалгах
                        </Button>
                     </div>
                  </WrapperBox>
                  <WrapperBox padding="0px" margin="30px 0 0 0">
                     <div className="title">Үүсэх хуваарь</div>

                     <div className="table">
                        <input className="hidden" ref={checkedDataWrapperRef} />
                        <Table loading={isLoadingCheck} columns={columnDef} data={chekedData} hidePagination hideHead />
                     </div>
                  </WrapperBox>
               </div>
               <div className="right_side">
                  <WrapperBox padding="0px">
                     <div className="title">7 хоногийн хуваарь</div>
                     <Table columns={columnDefSchedule} data={workingSchedule} hidePagination hideHead />
                  </WrapperBox>
               </div>
            </div>
            {/* </WrapperBox> */}
         </div>
      </StyledAction>
   );
};
const SelectBranch = ({ branches, control, name }) => {
   const { field } = useController({ control, name: name });
   console.log(branches);
   return (
      <StyledList>
         <div className="header_search"></div>
         <div className="list_parent">
            {branches?.map((item, index) => {
               return (
                  <div
                     key={index}
                     // onClick={() => {
                     //    if (multiple) {
                     //       field.value?.find((value) => item.id === value.id)
                     //          ? field.onChange(field.value?.filter((element) => element.id !== item.id))
                     //          : field.onChange([...(field.value ?? []), { id: item.id, name: item.name }]);
                     //    } else {
                     //       field.onChange(item.id);
                     //    }
                     // }}
                     className="items"
                  >
                     <Checkbox
                        onChange={() => {
                           field.onChange(item.id);
                        }}
                        checked={field.value === item.id ? true : false}
                     />
                     <img src={!item?.image || item?.image === '' ? holder : item?.image} alt="img" />
                     <span className="name">{item?.name}</span>
                  </div>
               );
            })}
         </div>
      </StyledList>
   );
};
export default Action;
const StyledAction = styled.div`
   margin-bottom: 80px;
   .parent {
      width: 100%;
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
               margin-top: 24px;
               display: flex;
               justify-content: flex-end;
            }
         }
         .right_side {
            display: flex;
            flex-direction: column;
            grid-column: span 4 / auto;
            position: sticky;
            top: 70px;
            align-self: start;
            .half {
               display: flex;
               gap: 20px;
               flex: 50%;
            }
         }
      }
   }
   .title {
      padding: 15px;
      font-size: ${(props) => props.theme.fs2};
      font-weight: 500;
   }
   .hidden {
      height: 0;
      padding: 0;
      border: none;
   }
`;
const columnDef = [
   {
      header: '',
      accessorKey: 'index',
      size: 100,
      cell: ({ row }) => {
         return <StyledIndex>{row.index + 1}.</StyledIndex>;
      },
   },
   {
      header: 'Өдөр',
      accessorKey: 'week_day',
      size: 100,
      cell: ({ row, getValue }) => {
         return <StyledIndex>{getDayName(parseInt(getValue()))}</StyledIndex>;
      },
   },
   {
      header: 'Эхлэх хугацаа',
      accessorKey: 'date_with_time_zone',
      size: 200,
      cell: ({ row, getValue }) => {
         return (
            <StyledCont>
               {
                  <div className="dd">
                     <div className="box">{format(new Date(getValue()), 'yyyy-MM-dd')}</div>
                     <div className="box">{format(new Date(getValue()), 'HH:mm')}</div>
                  </div>
               }
            </StyledCont>
         );
      },
   },
   {
      header: 'Дуусах хугацаа',
      accessorKey: 'end_date',
      size: 200,
      cell: ({ row, getValue }) => {
         const startDate = row.original.date_with_time_zone;
         // const result = addMinutes(new Date(2014, 6, 10, 12, 0), 30);
         return (
            <StyledCont>
               {
                  <div className="dd">
                     <div className="box">
                        {format(addMinutes(new Date(startDate), row.original?.interval_duration_minute ?? 0), 'yyyy-MM-dd')}
                     </div>
                     <div className="box">
                        {format(addMinutes(new Date(startDate), row.original?.interval_duration_minute ?? 0), 'HH:mm')}
                     </div>
                  </div>
               }
            </StyledCont>
         );
      },
   },
];
const columnDefSchedule = [
   {
      header: 'Өдөр',
      accessorKey: '0',
      size: 60,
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
                       <div className="dd" key={index}>
                          <div className="box">{`${item.start} - ${item.end}`}</div>
                          <div className="box">{`${item.type}`}</div>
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
   .dd {
      display: flex;
      gap: 10px;
   }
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
