import { useQuery } from '@tanstack/react-query';
import { Checkbox } from 'components/custom';
import Accordning from 'components/custom/Accordning';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const Filters = ({ setFilter, filter, setBookingLimitType }) => {
   const [service, setService] = useState();
   const handleFilter = (name, data) => {
      setFilter((prev) => ({ ...prev, [name]: data }));
   };
   useEffect(() => {
      if (filter?.service_id) {
         const serv = data.find((item) => item?._id === filter?.service_id[0]);
         if (serv) {
            setService({ ...serv?._source, id: serv?._id });
            setBookingLimitType && setBookingLimitType(serv?._source?.booking_limit_type);
            handleFilter('branch_id', serv?._source.branches[0]?.id);
         }
      }
   }, [filter?.service_id]);

   useEffect(() => {
      const room = service?.rooms.find((item) => item?.branch === filter?.branch_id);
      if (room) {
         handleFilter('room_id', room?.id);
      }
   }, [filter?.branch_id]);
   const { data = [] } = useQuery({
      queryKey: [`${qKey.service}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'services/search',
            method: 'post',
            // body: {
            //    page: 1,
            //    pageSize: 10,
            // },
         }),
      onSuccess: (resdata) => {
         if (resdata.length > 0) {
            handleFilter('service_id', [resdata[0]?._id]);
         }
      },
   });

   return (
      <StyledServices>
         <Accordning
            defaultValue={0}
            className="services"
            padding="10px"
            opions={[
               {
                  title: 'Үйлчилгээнүүд',
                  content: (
                     <div className="handle_container">
                        {data?.map((item, ind) => {
                           return (
                              <div key={ind} className="items">
                                 <Checkbox
                                    label={item._source.name}
                                    checked={service?.id?.includes(item._id)}
                                    onChange={() => {
                                       handleFilter('service_id', [item._id]);
                                    }}
                                 />
                              </div>
                           );
                        })}
                     </div>
                  ),
               },
            ]}
            withBorder
         />
         <Accordning
            defaultValue={0}
            className="services"
            padding="10px"
            opions={[
               {
                  title: 'Салбарууд',
                  content: (
                     <div className="handle_container">
                        {service?.branches?.map((item, ind) => {
                           return (
                              <div key={ind} className="items">
                                 <Checkbox
                                    label={item.name}
                                    checked={filter?.branch_id?.includes(item.id)}
                                    onChange={() => {
                                       handleFilter('branch_id', item.id);
                                    }}
                                 />
                              </div>
                           );
                        })}
                     </div>
                  ),
               },
            ]}
            withBorder
         />
         <Accordning
            defaultValue={0}
            className="services"
            padding="10px"
            opions={[
               {
                  title: 'Өрөөнүүд',
                  content: (
                     <div className="handle_container">
                        {service?.rooms?.map((item, ind) => {
                           return (
                              item.branch === filter?.branch_id && (
                                 <div key={ind} className="items">
                                    <Checkbox
                                       label={item.name}
                                       checked={filter?.room_id?.includes(item.id)}
                                       onChange={() => {
                                          handleFilter('room_id', item.id);
                                       }}
                                    />
                                 </div>
                              )
                           );
                        })}
                     </div>
                  ),
               },
            ]}
            withBorder
         />
      </StyledServices>
   );
};

export default Filters;
const StyledServices = styled.div`
   .services {
      padding: 0;
      .handle_container {
         display: flex;
         flex-direction: column;
         gap: 10px;
      }
   }
`;
