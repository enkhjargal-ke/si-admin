import React, { useState } from 'react';
import { Button, Dialog, Tabs, TextInput } from 'components/custom';
import { useMutation } from '@tanstack/react-query';
import request from 'utils/request';
import { holder } from 'pages/storefront/products';
import styled from 'styled-components';
import moment from 'moment';
import Appointment from './Appointment';
import SlotOrders from './SlotOrders';

const SelectSlot = ({ selected, handle, refetch }) => {
   const [modalOpen, setModalOpen] = useState(false);
   const [current, setCurrent] = useState('main'); //mainconfig
   const { mutate, isLoading } = useMutation({
      mutationFn: (type) =>
         request({
            mainUrl: window.urls.product,
            method: 'post',
            url: 'slot/bulk/update',
            body: {
               slot_type: selected?.data?.service_data?.booking_limit_type,
               slot_ids: [selected?.data?.id],
               action: type,
            },
         }),
      onSuccess: () => {
         refetch();
         handle(false);
         // refetch();
      },
   });
   const closeDialog = () => {
      handle(false);
      setModalOpen(false);
   };
   return (
      <StyledContent>
         <Tabs size="small" activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         {current === 'main' && (
            <div className="content">
               <div className="header">
                  {/* <div className="title">{selected?.data?.service_data?.name}</div> */}
                  <div className="cc">
                     <div className="time">
                        {moment(selected?.data?.start).format('YYYY MMM Do, HH:mm')} - {moment(selected?.data?.end).format('HH:mm')}
                     </div>
                     <div className="button">
                        {selected?.data?.available_slot > 0 && (
                           <Button loading={isLoading} onClick={() => setModalOpen(true)}>
                              Цаг захиалах
                           </Button>
                        )}
                     </div>
                  </div>
               </div>
               <div className="content-body">
                  <div className="slots">
                     <div className="half-items">
                        <TextInput className="item" disabled label="Нийт захиалга" value={selected?.data?.total_slot} />
                        <TextInput className="item" disabled label="Үлдсэн захиалга" value={selected?.data?.available_slot} />
                     </div>
                     <div className="half-items">
                        <TextInput className="item" disabled label="Баталгаажаагүй захиалга" value={selected?.data?.locked_slot} />
                        <TextInput className="item" disabled label="Баталгаажсан захиалга" value={selected?.data?.booked_slot} />
                     </div>
                  </div>
                  <div className="content">
                     <div className="wrapper">
                        <div className="items">
                           <div className="title">Салбар</div>
                           <div className="item-wrapper">
                              <TextInput className="item" disabled label="Нэр" value={selected?.data?.branch_data?.name} />
                              <div className="item">
                                 <img
                                    className="image"
                                    src={
                                       selected?.data?.branch_data?.image !== '' && selected?.data?.branch_data?.image
                                          ? selected?.data?.branch_data?.image
                                          : holder
                                    }
                                    alt="img"
                                 />
                              </div>
                           </div>
                        </div>
                        <div className="items">
                           <div className="title">Өрөө</div>
                           <div className="item-wrapper">
                              <TextInput className="item" disabled label="Нэр" value={selected?.data?.room_data?.name} />
                              <div className="item">
                                 <img
                                    className="image"
                                    src={
                                       selected?.data?.room_data?.image !== '' && selected?.data?.room_data?.image
                                          ? selected?.data?.room_data?.image
                                          : holder
                                    }
                                    alt="img"
                                 />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="actions">
                     {selected?.data?.blocked_slot > 0 ? (
                        <Button loading={isLoading} onClick={() => mutate('unblock')}>
                           Идэвхитэй болгох
                        </Button>
                     ) : (
                        <Button loading={isLoading} onClick={() => mutate('block')}>
                           Идэвхигүй болгох
                        </Button>
                     )}
                  </div>
               </div>
            </div>
         )}
         {current === 'orders' && <SlotOrders id={selected?.data?.id} />}

         <Dialog
            padding="0px"
            depth={1}
            title={`${moment(selected?.data?.start).format('YYYY MMM Do, HH:mm')} - ${moment(selected?.data?.end).format('HH:mm')}`}
            width={600}
            open={modalOpen}
            onCancel={() => setModalOpen(false)}
         >
            <Appointment closeDialog={closeDialog} selected={selected?.data} refetch={refetch} />
         </Dialog>
      </StyledContent>
   );
};

export default SelectSlot;

const items = [
   {
      label: 'Ерөнхий мэдээлэл',
      key: 'main',
   },
   {
      label: 'Захиалгууд',
      key: 'orders',
   },
];

const StyledContent = styled.div`
   display: flex;
   flex-direction: column;
   color: #000;
   overflow: auto;
   position: relative;
   .content {
      display: flex;
      flex-direction: column;
      gap: 20px;
   }
   .header {
      display: flex;
      flex-direction: column;
      gap: 15px;
      .title {
         font-weight: 600;
         font-size: ${(props) => props.theme.fs4};
      }
      .cc {
         display: flex;
         justify-content: space-between;
         align-items: center;
         .time {
            font-weight: 500;
            font-size: ${(props) => props.theme.fs3};
         }
      }
   }
   .content-body {
      display: flex;
      flex-direction: column;
      gap: 20px;
      .slots {
         display: flex;
         flex-direction: column;
         gap: 15px;
         // border-bottom: 1px solid #dfe5f4;
      }
      .content {
         .wrapper {
            display: flex;
            flex-direction: column;
            gap: 15px;
            .items {
               display: flex;
               flex-direction: column;
               gap: 15px;
               .title {
                  font-weight: 600;
                  font-size: ${(props) => props.theme.fs2};
               }
               .item-wrapper {
                  display: grid;
                  grid-template-columns: calc(70% - 20px) 30%;
                  gap: 20px;
                  .item {
                     margin-bottom: 0;
                  }
                  .image {
                     width: 70px;
                     height: 100%;
                     object-fit: cover;
                     border-radius: 6px;
                  }
               }
            }
         }
      }

      .half-items {
         display: flex;
         justify-content: space-between;
         gap: 20px;
         > .item {
            width: 50%;
            margin-bottom: 0;
         }
      }
      .actions {
         display: flex;
         justify-content: end;
         gap: 20px;
         position: sticky;
         bottom: 0;
         background: #fff;
      }
   }
`;
