import { useQuery } from '@tanstack/react-query';
import { Button, Checkbox, Dialog, SelectInput, Table, TextInput } from 'components/custom';
import EmptyState from 'components/EmptyState';
import Header from 'components/layouts/Header';
import { Empty } from 'components/svgs/advanced';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import React, { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { GoTrash } from 'react-icons/go';
import { MdCheck } from 'react-icons/md';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request, { useReFetch } from 'utils/request';

const typeOptions = Object.freeze([
   { value: 'work', label: 'work' },
   { value: 'break', label: 'break' },
]);

const initialSchedule = {
   start: '09:00',
   end: '18:00',
   type: 'work',
};

const weekday = {
   0: [],
   1: [],
   2: [],
   3: [],
   4: [],
   5: [],
   6: [],
};
const initialAction = Object.freeze({ isOpen: false, type: 'add', data: weekday });
const index = ({ serviceid }) => {
   const { handleSubmit, control, reset, watch } = useForm({ defaultValues: weekday });
   const schedule = watch();
   const [selectData, setSelectData] = useState(initialAction);
   const { data = [], isLoading } = useQuery({
      enabled: !(serviceid === 'new'),
      queryKey: [qKey.schedule, serviceid],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `schedule/list`,
            method: 'post',
            body: {
               service_id: serviceid,
            },
         }),
      onSuccess: (resdata) => {
         const data = resdata.map((item) => ({ type: 'edit', data: { ...item?._source, _id: item._id } }));
         reset({ ...weekday, ...Object.groupBy(data, (item) => item.data.week_day) });
      },
      onError: (e) => {
         console.log(e);
      },
   });
   const handleForm = (data) => {
      let addDatas = [];
      let editDatas = [];
      let removeDatas = [];
      Object.keys(data).map((item, index) => {
         Object.keys(data[index]).map((it, ind) => {
            const dd = data[index][ind];
            if (dd.type === 'add') {
               addDatas.push(dd.data);
            } else if (dd.type === 'edit') {
               editDatas.push(dd.data);
            } else if (dd.type === 'remove') {
               if (dd.data._id) removeDatas.push(dd.data);
            }
         });
      });

      const promiseArray = (array, method) =>
         array.map((item) =>
            request({
               mainUrl: window.urls.product,
               url: method === 'post' ? 'schedule' : `schedule/${item._id}`,
               method: method,
               body: method === 'delete' ? { id: item._id } : item,
            })
         );
      Promise.all([promiseArray(addDatas, 'post'), promiseArray(editDatas, 'put'), promiseArray(removeDatas, 'delete')])
         .then((data) => {
            setSelectData({ isOpen: false });
            useReFetch(qKey.schedule, serviceid);
         })
         .catch((err) => {
            console.log(err);
         });
   };
   return (
      <StyledContainer>
         {/* <div className="wrap">
            <div className="action">
               <Button
                  icon={<MdCheck />}
                  onClick={(e) => {
                     setSelectData((prev) => ({ ...prev, isOpen: true }));
                  }}
                  size="sm"
               >
                  {data.length === 0 ? 'Үүсгэх' : 'Засах'}
               </Button>
            </div>
            <Table loading={isLoading} data={[schedule]} columns={columnDef} hideHead hidePagination className="table" />
         </div> */}
         {data?.length === 0 ? (
            <EmptyState
               icon={<Empty />}
               action={() => setSelectData((prev) => ({ ...prev, isOpen: true }))}
               title="Schedule үүсгэх"
               actionTitle={`Schedule үүсгэх`}
            />
         ) : (
            <div className="wrap">
               <Header className={'header'} btntext="Schedule засах" onClick={() => setSelectData((prev) => ({ ...prev, isOpen: true }))} />{' '}
               <Table loading={isLoading} data={[schedule]} columns={columnDef} hideHead hidePagination className="table" />
               {/* <Table
                  loading={isLoading}
                  columns={columnDef}
                  action={handle}
                  data={data?.map((item) => ({ id: item?._id, ...item?._source }))}
               /> */}
            </div>
         )}
         <Dialog
            width={600}
            title={'Schedule'}
            open={selectData.isOpen}
            padding="0px"
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <StyledHours>
               {Object.keys(schedule)?.map((item, index) => (
                  <StyledBox key={index}>
                     <div className="hr"></div>
                     <DayBox control={control} name={item} index={index} serviceid={serviceid} />
                  </StyledBox>
               ))}
               <div className="footer">
                  <Button variant="default" type="button">
                     Болих
                  </Button>

                  <Button onClick={handleSubmit(handleForm)} className="main">
                     Хадгалах
                  </Button>
               </div>
            </StyledHours>
         </Dialog>
      </StyledContainer>
   );
};

export default index;
const DayBox = ({ control, name, index, serviceid }) => {
   const { fields, append, remove, update } = useFieldArray({ control, name: name });
   const [isActive, setActive] = useState(fields.length !== 0);
   useEffect(() => {
      if (fields.length === 0 && isActive) {
         append({ type: 'add', data: { ...initialSchedule, week_day: parseInt(name), service_id: serviceid } });
      }
   }, [isActive]);
   useEffect(() => {
      if (fields.length === fields.filter((item) => item.type === 'remove').length && isActive) {
         setActive(false);
      }
   }, [fields]);
   return (
      <StyledDayBox>
         <div className="day-name">
            <Checkbox
               onChange={(e) => {
                  setActive(e);
                  if (!e) {
                     fields.map((item, index) => update(index, { ...item, type: 'remove' }));
                  }
               }}
               checked={isActive}
               label={getDayName(index)}
            />
         </div>
         <div className="work">
            {isActive ? (
               <div className="items">
                  {fields.map(
                     (item, ind) =>
                        item.type !== 'remove' && (
                           <StyledItem key={ind}>
                              <div className="time">
                                 <TextInput
                                    className="input"
                                    value={item?.data?.start}
                                    onChange={(n, value) => {
                                       update(ind, { ...item, data: { ...item.data, start: value } });
                                    }}
                                    type="time"
                                    rules={{
                                       required: true,
                                    }}
                                 />
                                 <TextInput
                                    className="input"
                                    value={item.data.end}
                                    onChange={(n, value) => {
                                       update(ind, { ...item, data: { ...item.data, end: value } });
                                    }}
                                    type="time"
                                    rules={{
                                       required: true,
                                    }}
                                 />
                              </div>
                              <div className="type">
                                 <SelectInput
                                    className="input"
                                    options={typeOptions}
                                    value={item.data.type}
                                    onChange={(e) => update(ind, { ...item, data: { ...item.data, type: e } })}
                                    selectValue="value"
                                    selectLabel="label"
                                    isClearable={false}
                                 />
                              </div>
                              <div className="actions">
                                 <Button
                                    icon={<GoTrash />}
                                    onClick={() => (item.data._id ? update(ind, { ...item, type: 'remove' }) : remove(ind))}
                                    width="100%"
                                    danger
                                    variant="default"
                                 />
                              </div>
                           </StyledItem>
                        )
                  )}
               </div>
            ) : (
               <span>Ажиллахгүй</span>
            )}
         </div>

         {isActive && (
            <div className="add">
               <AddTextButton
                  text=""
                  onClick={() => append({ type: 'add', data: { ...initialSchedule, week_day: parseInt(name), service_id: serviceid } })}
               />
            </div>
         )}
      </StyledDayBox>
   );
};
const StyledBox = styled.div``;
const StyledItem = styled.div`
   display: flex;
   gap: 10px;
   justify-content: space-between;
   .time {
      display: flex;
   }
   .input {
      margin-bottom: 0;
   }
`;
const StyledContainer = styled.div`
   display: flex;
   justify-content: flex-end;
   .wrap {
      display: flex;
      flex-direction: column;
      .header {
         padding: 20px;
      }
   }
`;
const StyledDayBox = styled.div`
   padding: 20px;
   display: grid;
   grid-template-columns: repeat(12, 1fr);
   .day-name {
      grid-column: span 3;
   }
   .work {
      display: flex;
      align-items: center;
      grid-column: span 8;
      .items {
         display: flex;
         flex-direction: column;
         gap: 10px;
      }
   }
   .actions {
      grid-column: span 1;
   }
`;
const StyledHours = styled.div`
   .hr {
      background-color: #dfe5f4;
      max-height: 1px;
      width: 100%;
      height: 1px;
      padding: 0;
      margin: 0;
   }
   .footer {
      padding: 10px;
      display: flex;
      gap: 10px;
      justify-content: flex-end;
   }
`;
export const getDayName = (index) => {
   switch (index) {
      case 0:
         return 'Sunday';
      case 1:
         return 'Monday';
      case 2:
         return 'Tuesday';
      case 3:
         return 'Wednesday';
      case 4:
         return 'Thursday';
      case 5:
         return 'Friday';
      case 6:
         return 'Saturday';
   }
};
const renderData = ({ row, getValue }) => {
   return (
      <StyledCont>
         {getValue()?.map((item, index) => (
            <div key={index} className="box">
               {`${item.data.start} - ${item.data.end}`}
            </div>
         ))}
      </StyledCont>
   );
};
const columnDef = [
   {
      header: 'Sunday',
      accessorKey: '0',
      size: '100%',
      cell: renderData,
   },
   {
      header: 'Monday',
      accessorKey: '1',
      cell: renderData,
      size: '100%',
   },
   {
      header: 'Tuesday',
      accessorKey: '2',
      cell: renderData,
      size: '100%',
   },
   {
      header: 'Wednesday',
      accessorKey: '3',
      cell: renderData,
      size: '100%',
   },
   {
      header: 'Thursday',
      accessorKey: '4',
      cell: renderData,
      size: '100%',
   },
   {
      header: 'Friday',
      accessorKey: '5',
      cell: renderData,
      size: '100%',
   },
   {
      header: 'Saturday',
      accessorKey: '6',
      cell: renderData,
      size: '100%',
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
