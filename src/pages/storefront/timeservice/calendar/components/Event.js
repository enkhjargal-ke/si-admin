import React, { useState } from 'react';
import { styled } from 'styled-components';
import moment from 'moment';
import { Button, Popover, TextInput } from 'components/custom';
import { useMutation } from '@tanstack/react-query';
import request, { useReFetch } from 'utils/request';
import { holder } from 'pages/storefront/products';
moment.locale('mn');
const Event = ({ event, selectedEvent, setSelectedEvent, refetch }) => {
   return (
      <StykedContainer>
         <Popover
            sideOffset={10}
            open={selectedEvent === event?.id}
            triggerClass="popover"
            side="left"
            align="center"
            content={<Content event={event} setSelectedEvent={setSelectedEvent} refetch={refetch} />}
         >
            <StyledEvent eventcolor={event?.data?.available_slot === 0 ? eventColor.blocked : eventColor.unlock}>
               <div className="title">{event?.data?.service_data?.name}</div>
               <div className="time">
                  {moment(event.start).format('HH:mm')} - {moment(event.end).format('HH:mm')}{' '}
               </div>
            </StyledEvent>
         </Popover>
      </StykedContainer>
   );
};
const Content = ({ event, setSelectedEvent, refetch }) => {
   console.log(event);
   const { mutate, isLoading } = useMutation({
      mutationFn: (type) =>
         request({
            mainUrl: window.urls.product,
            method: 'post',
            url: 'slot/bulk/update',
            body: {
               slot_type: event?.data?.service_data?.booking_limit_type,
               slot_ids: [event?.id],
               action: type,
            },
         }),
      onSuccess: () => {
         refetch();
      },
   });
   return (
      <StyledContent>
         <div className="header">
            <div
               onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedEvent('');
               }}
               className="close"
            >
               <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                     d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
                     fill="currentColor"
                     fillRule="evenodd"
                     clipRule="evenodd"
                  ></path>
               </svg>
            </div>
            <div className="top">
               <div className="title">{event?.data?.service_data?.name}</div>
               <div className="time">
                  {moment(event?.start).format('YYYY MMM Do, HH:mm')} - {moment(event?.end).format('HH:mm')}
               </div>
            </div>
         </div>
         <div className="content-body">
            <div className="slots">
               <div className="half-items">
                  <TextInput className="item" disabled label="Total_slot" value={event?.data?.total_slot} />
                  <TextInput className="item" disabled label="Available_slot" value={event?.data?.available_slot} />
               </div>
               <div className="half-items">
                  <TextInput className="item" disabled label="Blocked_slot" value={event?.data?.blocked_slot} />
                  <TextInput className="item" disabled label="Booked_slot" value={event?.data?.booked_slot} />
               </div>
            </div>
            <div className="content">
               <div className="wrapper">
                  <div className="items">
                     <div className="title">Салбар</div>
                     <div className="item-wrapper">
                        <TextInput className="item" disabled label="Нэр" value={event?.data?.branch_data?.name} />
                        <div className="item">
                           <img
                              className="image"
                              src={
                                 event?.data?.branch_data?.image !== '' && event?.data?.branch_data?.image
                                    ? event?.data?.branch_data?.image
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
                        <TextInput className="item" disabled label="Нэр" value={event?.data?.room_data?.name} />
                        <div className="item">
                           <img
                              className="image"
                              src={
                                 event?.data?.room_data?.image !== '' && event?.data?.room_data?.image
                                    ? event?.data?.room_data?.image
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
               {event?.data?.blocked_slot === event?.data?.total_slot ? (
                  <Button loading={isLoading} onClick={() => mutate('unblock')}>
                     Unlock
                  </Button>
               ) : (
                  <>
                     <Button loading={isLoading} onClick={() => mutate('block')}>
                        Block
                     </Button>
                     <Button>Book</Button>
                  </>
               )}
            </div>
         </div>
      </StyledContent>
   );
};

export default Event;
const StykedContainer = styled.div`
   width: 100%;
   height: 100%;
   .popover {
      width: 100%;
      height: 100%;
   }
`;
const StyledEvent = styled.div`
   display: flex;
   flex-direction: column;
   gap: 5px;
   width: 100%;
   height: 100%;
   padding: 5px;
   background: ${(props) => props.eventcolor};
   .time {
      display: flex;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
   }
`;
export const eventColor = {
   unlock: '#0f62e6',
   blocked: '#cccccc',
};
const StyledContent = styled.div`
   display: flex;
   flex-direction: column;
   color: #000;
   min-width: 300px;
   max-width: 400px;
   max-height: 80vh;
   overflow: auto;
   position: relative;

   .header {
      display: flex;
      flex-direction: column;
      padding: 20px;
      border-bottom: 1px solid #dfe5f4;
      .close {
         text-align: right;
         position: sticky;
         top: 0;
         background: #fff;
      }
      .top {
         display: flex;
         flex-direction: column;
         gap: 15px;
         .title {
            font-weight: 600;
            font-size: ${(props) => props.theme.fs4};
         }
         .time {
            font-weight: 500;
            font-size: ${(props) => props.theme.fs3};
         }
      }
   }
   .content-body {
      display: flex;
      flex-direction: column;
      .slots {
         display: flex;
         flex-direction: column;
         gap: 15px;
         padding: 20px;
         border-bottom: 1px solid #dfe5f4;
      }
      .content {
         padding: 20px;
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
                  grid-template-columns: 70% 30%;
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
         padding: 20px;
         display: flex;
         justify-content: end;
         gap: 20px;
         position: sticky;
         bottom: 0;
         background: #fff;
      }
   }
`;
