import { useQuery } from '@tanstack/react-query';
import { Button, Checkbox, Dialog, SelectInput, Table, TextInput } from 'components/custom';
import EmptyState from 'components/EmptyState';
import Header from 'components/layouts/Header';
import { Empty } from 'components/svgs/advanced';
import AddTextButton from 'pages/storefront/products/component/AddTextButton';
import React, { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { GoTrash } from 'react-icons/go';
import { MdCheck, MdEdit } from 'react-icons/md';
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
const initialAction = Object.freeze({ isOpen: false, data: Object.entries(weekday) });
const index = ({ serviceid }) => {
   const [selectData, setSelectData] = useState(initialAction);
   const { isLoading } = useQuery({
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
         console.log(resdata);
         const data = resdata.map((item) => ({ ...item?._source, id: item._id }));
         const dd = { ...weekday, ...Object.groupBy(data, (item) => item.week_day) };
         setSelectData((prev) => ({ ...prev, data: Object.entries(dd) }));
      },
      onError: (e) => {
         console.log(e);
      },
   });
   return (
      <StyledContainer>
         {selectData?.data?.length === 0 ? (
            <EmptyState
               icon={<Empty />}
               action={() => setSelectData((prev) => ({ ...prev, isOpen: true }))}
               title="Schedule үүсгэх"
               actionTitle={`Schedule үүсгэх`}
               className="empty"
            />
         ) : (
            <div className="wrap">
               <div className="header">
                  <span className="title">7 хоногийн хуваарь</span>
                  <Button sizes="sm" onClick={() => setSelectData((prev) => ({ ...prev, isOpen: true }))} icon={<MdEdit />}>
                     Засах
                  </Button>
               </div>
               <Table loading={isLoading} data={selectData?.data} columns={columnDef} hideHead hidePagination className="table" />
            </div>
         )}
         <Dialog
            width={600}
            title={`Ажиллах хуваарь`}
            open={selectData.isOpen}
            padding="0px"
            onCancel={() => setSelectData((prev) => ({ ...prev, isOpen: false }))}
         >
            <ActionSchedule data={Object.fromEntries(selectData?.data)} setSelectData={setSelectData} serviceid={serviceid} />
         </Dialog>
      </StyledContainer>
   );
};

export default index;
const ActionSchedule = ({ data, setSelectData, serviceid }) => {
   const { handleSubmit, control, reset, watch } = useForm({ defaultValues: data });
   const handleForm = (newData) => {
      let addItems = [];
      let removeIds = [];
      Object.keys(data).map((item, index) => {
         Object.keys(data[index]).map((it, ind) => {
            const dd = data[index][ind];
            removeIds.push(dd.id);
         });
      });
      Object.keys(newData).map((item, index) => {
         Object.keys(newData[index]).map((it, ind) => {
            const dd = newData[index][ind];
            addItems.push(dd);
         });
      });
      const promiseArray = (array, method) =>
         array.map((item) =>
            request({
               mainUrl: window.urls.product,
               url: method === 'post' ? 'schedule' : `schedule/${item}`,
               method: method,
               body: method === 'delete' ? { id: item } : item,
            })
         );
      Promise.allSettled([promiseArray(removeIds, 'delete'), promiseArray(addItems, 'post')])
         .then((data) => {
            setSelectData((prev) => ({ ...prev, isOpen: false }));
            setTimeout(() => {
               useReFetch(qKey.schedule, serviceid);
            }, 1000);
         })
         .catch((err) => {
            console.log(err);
         });
   };
   return (
      <StyledHours>
         {Object.keys(data)?.map((item, index) => (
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
   );
};
const DayBox = ({ control, name, index, serviceid }) => {
   const { fields, append, remove, update } = useFieldArray({ control, name: name });
   const [isActive, setActive] = useState(fields.length !== 0);
   useEffect(() => {
      if (fields.length === 0 && isActive) {
         append({ ...initialSchedule, week_day: parseInt(name), service_id: serviceid });
      }
   }, [isActive]);
   useEffect(() => {
      if (fields.length === 0 && isActive) {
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
                     fields.map((item, index) => remove(index));
                  }
               }}
               checked={isActive}
               label={getDayName(index)}
            />
         </div>
         <div className="work">
            {isActive ? (
               <div className="items">
                  {fields.map((item, ind) => (
                     <StyledItem key={ind}>
                        <div className="time">
                           <TextInput
                              className="input"
                              value={item?.start}
                              onChange={(n, value) => {
                                 update(ind, { ...item, start: value });
                              }}
                              type="time"
                              rules={{
                                 required: true,
                              }}
                           />
                           <TextInput
                              className="input"
                              value={item.end}
                              onChange={(n, value) => {
                                 update(ind, { ...item, end: value });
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
                              value={item.type}
                              onChange={(e) => update(ind, { ...item, type: e })}
                              selectValue="value"
                              selectLabel="label"
                              isClearable={false}
                           />
                        </div>
                        <div className="actions">
                           <Button icon={<GoTrash />} onClick={() => remove(ind)} width="100%" danger variant="default" />
                        </div>
                     </StyledItem>
                  ))}
               </div>
            ) : (
               <span>Ажиллахгүй</span>
            )}
         </div>

         {isActive && (
            <div className="add">
               <AddTextButton text="" onClick={() => append({ ...initialSchedule, week_day: parseInt(name), service_id: serviceid })} />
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
   width: 100%;
   display: flex;
   justify-content: flex-end;
   .empty {
      width: 100%;
   }
   .wrap {
      display: flex;
      flex-direction: column;
      .header {
         padding: 20px;
         display: flex;
         justify-content: space-between;
         align-items: center;
      }
      .title {
         font-size: ${(props) => props.theme.fs2};
         font-weight: 500;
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
         return 'Ням';
      case 1:
         return 'Даваа';
      case 2:
         return 'Мягмар';
      case 3:
         return 'Лхагва';
      case 4:
         return 'Пүрэв';
      case 5:
         return 'Баасан';
      case 6:
         return 'Бямба';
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
      header: 'Хуваарь',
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

// const columnDef = [
//    {
//       header: 'Ням',
//       accessorKey: '0',
//       size: '100%',
//       cell: renderData,
//    },
//    {
//       header: 'Даваа',
//       accessorKey: '1',
//       cell: renderData,
//       size: '100%',
//    },
//    {
//       header: 'Мягмар',
//       accessorKey: '2',
//       cell: renderData,
//       size: '100%',
//    },
//    {
//       header: 'Лхагва',
//       accessorKey: '3',
//       cell: renderData,
//       size: '100%',
//    },
//    {
//       header: 'Пүрэв',
//       accessorKey: '4',
//       cell: renderData,
//       size: '100%',
//    },
//    {
//       header: 'Баасан',
//       accessorKey: '5',
//       cell: renderData,
//       size: '100%',
//    },
//    {
//       header: 'Бямба',
//       accessorKey: '6',
//       cell: renderData,
//       size: '100%',
//    },
// ];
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
