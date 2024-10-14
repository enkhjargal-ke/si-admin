import React, { useEffect, useRef, useState } from 'react'
import FullCalendar from '@fullcalendar/react'
import resourceTimelinePlugin from '@fullcalendar/resource-timeline'
import styled from 'styled-components'
import { qKey } from 'utils/config/queryKeys'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'
import { useQuery } from '@tanstack/react-query'
import request from 'utils/request'
import moment from 'moment'
import Event from './components/Event'
import { Button, DatePicker, Dialog } from 'components/custom'
import Order from './components/Order'
import Action from '../order/Action'
import { RiAddLine } from 'react-icons/ri'
const MyCalendar = () => {
   const now = moment()
   const [events, setEvents] = useState([])
   const [parentEvents, setParentEvents] = useState([])
   const [resources, setResources] = useState([])
   const [bookedSlots, setBookedSlots] = useState([])
   const [checkIn, setCheckin] = useState(now.startOf('month').format('YYYY-MM-DD'))
   const [checkOut, setCheckout] = useState(now.endOf('month').format('YYYY-MM-DD'))
   const [selected, setSelected] = useState({ isOpen: false, id: '', type: '' })
   const calendarRef = useRef(null)

   useQuery({
      queryKey: [`${qKey.reservationRoomType}/tree`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoomType}/tree`,
         }),
      onSuccess: (resdata) => {
         const data = Object.keys(resdata).map((key, index) => ({
            id: key,
            title: `${resdata[key].name} (${resdata[key].code})`,
            children: resdata[key].rooms.map((room, ind) => ({ id: room?.id, title: room?.roomNumber, customOrder: ind + 1 })),
            roomCount: resdata[key]?.roomCount ?? 0,
            customOrder: index + 1,
         }))
         setResources(data)
      },
   })

   const { refetch: refetchBookedSlots } = useQuery({
      queryKey: [`${qKey.reservationRoomType}/findBookedSlotsByRoomTypes`, checkIn, checkOut],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: `${qKey.reservationRoomType}/findBookedSlotsByRoomTypes`,
            searchParams: {
               start: moment(checkIn).format('YYYY-MM-DD'),
               end: moment(checkOut).format('YYYY-MM-DD'),
            },
         }),
      onSuccess: (resdata) => {
         setBookedSlots(resdata?.by_room_type?.buckets)
      },
   })

   const { refetch: refetchOrders } = useQuery({
      queryKey: [`${qKey.reservation}-item`, checkIn, checkOut],
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: `${qKey.reservation}-item`,
            searchParams: {
               start: moment(checkIn).format('YYYY-MM-DD'),
               end: moment(checkOut).format('YYYY-MM-DD'),
            },
         }),
      onSuccess: (resdata) => {
         let data = []
         resdata?.data?.forEach((order) => {
            data.push({
               order,
               title: order?.reservation_id?.user_name,
               start: moment(order?.checkin_date).format(),
               end: moment(order?.checkout_date).subtract(1, 'days').format(),
               resourceId: order?.room_id,
               backgroundColor: reservedColor,
               borderRadius: '10px',
            })
         })
         setEvents(data)
      },
   })

   useEffect(() => {
      fetchEvents()
   }, [checkIn, checkOut, resources, bookedSlots])

   const fetchEvents = async () => {
      if (calendarRef.current) {
         const calendarApi = calendarRef.current.getApi()
         const view = calendarApi.view
         const start = new Date(view.activeStart)
         const end = new Date(view.activeEnd)
         const parentEvents = []
         const fetchResourceEvents = async (item) => {
            const bookedRoomType = bookedSlots?.find((roomType) => roomType?.key === item?.id)
            for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
               let bookedCount = 0
               if (bookedRoomType) {
                  let findDay = bookedRoomType?.by_date?.buckets.find((slot) => moment(d).format('YYYY-MM-DD') === slot?.key_as_string?.substring(0, 10))
                  if (findDay) {
                     bookedCount = findDay?.doc_count
                  }
               }
               parentEvents.push({
                  title: `${bookedCount} / ${item?.roomCount}`,
                  start: moment(d).startOf('day').format(),
                  end: moment(d).endOf('day').format(),
                  resourceId: item?.id,
                  backgroundColor: 'rgb(245, 247, 249)',
                  textColor: 'black',
                  level: 0,
                  roomCount: item?.roomCount,
                  bookedCount,
                  classNames: 'full-height-event',
               })
            }
         }
         await Promise.all(resources.map((item) => fetchResourceEvents(item)))
         setParentEvents(parentEvents)
      }
   }
   const handleEventClick = (info) => {
      setSelected({ isOpen: true, id: info.event.extendedProps?.order?.reservation_id?.id, type: 'event' })
   }
   const renderSlotLabel = (arg) => {
      if (arg.level === 0) {
         const month = monthNames[arg.date.getMonth()]
         const year = arg.date.getFullYear()
         return `${month} ${year}`
      } else if (arg.level === 1) {
         const day = dayNames[arg.date.getDay()]
         const dayOfMonth = arg.date.getDate()
         return `${dayOfMonth} ${day}`
      }
   }

   const handleOrder = () => {
      refetchOrders()
      refetchBookedSlots()
   }
   return (
      <StyledC>
         <div className="header_toolbar">
            <div className="dates">
               <DatePicker onlyInp label="Эхлэх огноо" name="checkinDate" value={checkIn} onChange={(_, value) => setCheckin(value)} />
               <DatePicker onlyInp label="Дуусах огноо" name="checkoutDate" value={checkOut} onChange={(_, value) => setCheckout(value)} />
            </div>
            <div className="dd">
               <PermissionWrapper accessKey={permissionKey.reservation_create}>
                  <Button variant="primary" icon={<RiAddLine />} onClick={() => setSelected({ isOpen: true, type: 'add' })}>
                     Захиалга үүсгэх
                  </Button>
               </PermissionWrapper>
            </div>
         </div>
         <FullCalendar
            ref={calendarRef}
            // datesSet={fetchEvents}
            schedulerLicenseKey="CC-Attribution-NonCommercial-NoDerivatives"
            eventContent={(props) => <Event data={props} />}
            resources={resources}
            resourceOrder={function (a, b) {
               return a.customOrder - b.customOrder
            }}
            plugins={[resourceTimelinePlugin]}
            initialView="pastAndFutureView"
            events={[...events, ...parentEvents]}
            eventClick={handleEventClick}
            resourceAreaHeaderContent="Өрөөнүүд"
            contentHeight={620}
            headerToolbar={{
               left: '',
               // center: 'title',
               // right: 'prev,next today',
               center: '',
               right: '',
            }}
            titleFormat={{ year: 'numeric', month: 'long', day: 'numeric' }}
            allDaySlot={true}
            slotLabelFormat={[
               { month: 'long', year: 'numeric' }, // top level of text
               { weekday: 'short', day: 'numeric' }, // lower level of text
            ]}
            slotMinWidth={100}
            slotDuration={{ days: 1 }}
            slotLabelClassNames="fc-day-header"
            slotLabelContent={renderSlotLabel}
            views={{
               pastAndFutureView: {
                  type: 'resourceTimeline',
                  visibleRange: {
                     start: checkIn,
                     end: checkOut,
                  },
               },
            }}
            // buttonText={{
            //    today: 'Өнөөдөр',
            //    week: 'Weekly',
            //    listWeek: 'List',
            //    day: 'Day',
            //    prev: 'Өмнөх',
            //    next: 'Дараагийх',
            //    resourceTimelineDay: 'Daily',
            // }}
         />

         <Dialog
            title={selected?.type === 'event' ? 'Захиалга' : 'Захиалга үүсгэх'}
            width={selected?.type === 'event' ? 600 : 800}
            open={selected.isOpen}
            onCancel={() => setSelected({ isOpen: false })}
         >
            {selected?.type === 'add' && <Action select={selected} setSelect={setSelected} refetch={handleOrder} />}
            {selected?.type === 'event' && <Order selected={selected} />}
         </Dialog>
      </StyledC>
   )
}

const StyledC = styled.div`
   margin-top: 20px;
   .header_toolbar {
      display: flex;
      justify-content: space-between;
      align-items: end;
      .dates {
         display: flex;
         gap: 24px;
      }
   }
   .fc-timeline {
      background-color: ${(props) => (props.theme.isDark ? `` : `#fff`)};
   }
   .fc-event {
      cursor: pointer;
      border-radius: 8px;
      border: none;
   }
   .fc-timeline-event {
      background: none !important;
   }
   .fc .fc-timeline-slot {
   }
   .fc-timeline-lane-frame,
   .fc-datagrid-cell-frame {
      min-height: 30px;
   }
   .fc-event.full-height-event {
      height: 100% !important;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 5px; /* Optional: for rounded corners */
   }

   .fc-event.full-height-event .fc-event-main {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
   }
   // fc-timeline-event-harness {
   //    height: 100%;
   // }
`
export default MyCalendar
const monthNames = [
   'Нэгдүгээр сар',
   'Хоёрдугаар сар',
   'Гуравдугаар сар',
   'Дөрөвдүгээр сар',
   'Тавдугаар сар',
   'Зургаадугаар сар',
   'Долоодугаар сар',
   'Наймдугаар сар',
   'Есдүгээр сар',
   'Аравдугаар сар',
   'Арваннэгдүгээр сар',
   'Арванхоёрдугаар сар',
]
const dayNames = ['Ням', 'Дав', 'Мяг', 'Лха', 'Пүр', 'Баа', 'Бям']
const reservedColor = '#5999ff'
// const checkedInColor = '#25a55a'
// const checkedOutColor = '#878AAD'
