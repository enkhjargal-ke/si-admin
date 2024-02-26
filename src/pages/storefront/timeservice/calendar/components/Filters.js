import { useQuery } from '@tanstack/react-query';
import { Checkbox } from 'components/custom';
import Accordning from 'components/custom/Accordning';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const Filters = ({ setFilter, filter, setBookingLimitType }) => {
   const [service, setService] = useState();
   const [custFilter, setCustFilter] = useState(filter);
   const [accordionValue, setAccordion] = useState(['value-0', 'value-1', 'value-2']);
   const handleFilter = (name, data) => {
      if (name === 'service_id') {
         setCustFilter({ service_id: data });
      } else if (name === 'branch_id') {
         setCustFilter((prev) => ({ ...prev, [name]: data, room_id: '' }));
      } else {
         setCustFilter((prev) => ({ ...prev, [name]: data }));
      }
   };
   useEffect(() => {
      if (custFilter?.room_id) {
         setFilter((prev) => ({ ...prev, ...custFilter }));
      }
   }, [custFilter?.room_id]);
   useEffect(() => {
      if (custFilter?.service_id) {
         const serv = data.find((item) => item?._id === custFilter?.service_id[0]);
         if (serv) {
            setService({ ...serv?._source, id: serv?._id });
            setBookingLimitType && setBookingLimitType(serv?._source?.booking_limit_type);
            handleFilter('branch_id', serv?._source.branches[0]?.id);
         }
      }
   }, [custFilter?.service_id]);

   useEffect(() => {
      const room = service?.rooms.find((item) => item?.branch === custFilter?.branch_id);
      if (room) {
         handleFilter('room_id', room?.id);
      }
   }, [custFilter?.branch_id]);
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
            className="services"
            padding="10px"
            value={accordionValue}
            onValueChange={(items) => setAccordion(items)}
            type="multiple"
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
               {
                  title: 'Салбарууд',
                  content: (
                     <div className="handle_container">
                        {service?.branches?.map((item, ind) => {
                           return (
                              <div key={ind} className="items">
                                 <Checkbox
                                    label={item.name}
                                    checked={custFilter?.branch_id?.includes(item.id)}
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
               {
                  title: 'Өрөөнүүд',
                  content: (
                     <div className="handle_container">
                        {service?.rooms?.map((item, ind) => {
                           return (
                              item.branch === custFilter?.branch_id && (
                                 <div key={ind} className="items">
                                    <Checkbox
                                       label={item.name}
                                       checked={custFilter?.room_id?.includes(item.id)}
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
