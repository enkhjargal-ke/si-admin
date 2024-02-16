import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, SelectInput, Table, TextInput } from 'components/custom';
import React, { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { styled } from 'styled-components';
import { CommaPrice } from 'utils/CellRenders';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';
import { validEmail, validPhoneNum } from 'utils/setErroToInput';
import moment from 'moment';
import FillFormService from './FillFormService';
import SelectOptions from './SelectOptions';

const initial = {
   service_id: '',
   user: {
      full_name: '',
      phone_number: '',
      email: '',
   },
   service_branch: '',
   service_room: '',
   slot_id: '',
   price_options: [],
   service_option: [],
   booking_form_data: [],
};
const Appointment = ({ selected, handle }) => {
   const [slotData, setSlotData] = useState(selected);
   const { handleSubmit, control, watch, setValue } = useForm({
      defaultValues: {
         ...initial,
         service_id: slotData?.service_id,
         slot_id: slotData?.id,
         service_branch: slotData?.branch_id,
         service_room: slotData?.room_id,
      },
   });
   useEffect(() => {
      setValue(
         'price_options',
         slotData?.service_data?.price?.price_options?.map((item) => ({
            key: item.key,
            name: item.label,
            price: item.price,
            count: 0,
         }))
      );
   }, [slotData]);
   const book = watch();
   console.log(book);
   const { data: allSlotDatas, isLoading: isLoadingSlots } = useQuery({
      queryKey: [`${qKey.slot}/${slotData?.service_data?.booking_limit_type}/list`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/${slotData?.service_data?.booking_limit_type}/list`,
            method: 'post',
            body: {
               service_id: slotData?.service_id,
            },
         }),
   });

   const { isLoading: isLoadingSlot } = useQuery({
      queryKey: [`${qKey.slot}/${slotData?.service_data?.booking_limit_type}/${book?.slot_id}`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `slot/${slotData?.service_data?.booking_limit_type}/id/${book?.slot_id}`,
         }),
      onSuccess: (resdata) => {
         setSlotData({ ...resdata?._source, id: resdata?._id });
      },
   });
   const rowAction = (name, condition, rowIndex) => {
      if (name === 'count') {
         const newOne = book?.price_options?.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : item));
         setValue('price_options', newOne);
      }
   };
   const { mutate, isLoading } = useMutation({
      mutationFn: (body) =>
         request({
            mainUrl: window.urls.order,
            method: 'post',
            url: `appointment/admin`,
            body: body ?? {},
         }),
      onSuccess: () => {
         handle(false);
         useReFetch(`${qKey.calendar}/list`);
         //  navigate(`/webspaces/${storeid}/timeservice`);
      },
   });

   const submit = (data) => {
      mutate(data);
   };
   console.log(slotData?.service_data);
   return (
      <StyledContainer onSubmit={handleSubmit(submit)}>
         <div className="box">
            <div className="title">Хэрэглэгчийн мэдээлэл</div>
            <TextInput
               autoFocus={true}
               name="user.full_name"
               label="Овог нэр"
               control={control}
               rules={{ required: 'Овог нэр оруулна уу' }}
               placeholder="Овог нэр..."
            />
            <div className="row">
               <TextInput
                  control={control}
                  name="user.email"
                  rules={{
                     required: 'Е-мэйл хаяг аа оруулна уу',
                     ...validEmail,
                  }}
                  label="И-мэйл хаяг"
                  placeholder="И-мэйл хаяг"
                  type="email"
                  className="nomargin"
               />
               <TextInput
                  control={control}
                  name="user.phone_number"
                  label="Утасны дугаар"
                  rules={{
                     required: 'Утасны дугаараа оруулна уу',
                     ...validPhoneNum,
                  }}
                  type="number"
                  placeholder="Утасны дугаар"
                  className="nomargin"
               />
            </div>
         </div>
         <div className="box">
            {/* <SelectTimeSlot
               control={control}
               name="slot_id"
               servicetype={slotData?.service_data?.booking_limit_type}
               serviceid={slotData?.service_id}
            /> */}
            <SelectInput
               name="slot_id"
               rules={{ required: 'Slot id' }}
               control={control}
               label="Slot"
               isLoading={isLoadingSlots}
               placeholder="Slot"
               options={allSlotDatas?.map((item) => ({
                  label: `${moment(item._source.date_with_time_zone).format('MMM Do YY, ddd , HH:mm')} -- ${moment(
                     item._source.date_with_time_zone
                  )
                     .add(item?._source?.interval_duration_minute, 'minutes')
                     .format('MMM Do YY, ddd , HH:mm')}`,
                  value: item._id,
               }))}
            />
            <div className="title">
               <span>Үнэ</span>
               <StyledSlot>Боломжит Slot: {slotData?.available_slot}</StyledSlot>
            </div>
            <Table
               editable={true}
               hideHead
               hidePagination
               data={book?.price_options.map((el) => ({
                  ...el,
                  rowAction: rowAction,
                  //   vname: Object.keys(el.options)
                  //      ?.map((item) => el.options[item])
                  //      .join(' | '),
               }))}
               columns={columnDef}
            />
         </div>
         <div className="box">
            <div className="title">
               <span>Форм бөглөх</span>
            </div>
            <FillFormService
               setValue={setValue}
               control={control}
               name="booking_form_data"
               formdata={slotData?.service_data?.booking_form}
            />
         </div>
         <div className="box">
            <div className="title">
               <span>Үйлчилгээний төрөл сонгох</span>
            </div>
            <SelectOptions control={control} name="service_options" data={slotData?.service_data?.service_options} setValue={setValue} />
            {/* <FillFormService
               setValue={setValue}
               control={control}
               name="booking_form_data"
               formdata={slotData?.service_data?.booking_form}
            /> */}
         </div>
         <div className="footer">
            <Button loading={isLoading} type="submit">
               Цаг захиалах
            </Button>
         </div>
      </StyledContainer>
   );
};

export default Appointment;
const StyledContainer = styled.form`
   .box {
      padding: 25px;
      border-bottom: 1px solid ${(props) => props.theme.borderColor};
      .title {
         font-size: ${(props) => props.theme.fs2};
         font-weight: 600;
         padding-bottom: 25px;
         display: flex;
         justify-content: space-between;
         align-items: center;
      }
   }
   .row {
      display: flex;
      gap: 25px;
   }
   .nomargin {
      margin-bottom: 0;
   }
   .footer {
      padding: 25px;
      display: flex;
      justify-content: end;
   }
`;
const StyledSlot = styled.div`
   background: ${(props) => props.theme.lightTextColor};
   padding: 10px;
   border-radius: 6px;
   color: #fff;
`;
const columnDef = [
   {
      header: 'Нэр',
      accessorKey: 'name',
      size: 60,
      enableSorting: false,
   },
   {
      header: 'Үнэ',
      accessorKey: 'price',
      size: 60,
      enableSorting: false,
      cell: ({ getValue }) => CommaPrice(getValue()),
   },
   {
      header: 'Тоо/ширхэг',
      accessorKey: 'count',
      size: 50,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         if (row.original?.rowAction) {
            return (
               <StyledPrice>
                  <TextInput
                     name="count"
                     sizes="sm"
                     onlyInp
                     value={getValue()}
                     onChange={(name, value) => {
                        row.original?.rowAction(name, value, row.index);
                     }}
                  />{' '}
               </StyledPrice>
            );
         }
         return <StyledPrice>{CommaPrice(getValue())}</StyledPrice>;
      },
   },
];
const StyledPrice = styled.div`
   display: flex;
   justify-content: flex-end;
   gap: 10px;
   .custom_inp {
      input {
         text-align: right;
      }
   }
   .price {
      font-weight: 300;
      color: ${(props) => props.theme.lightTextColor};
      opacity: 0.8;
   }
`;
