import { useQuery } from '@tanstack/react-query';
import { Checkbox } from 'components/custom';
import Accordning from 'components/custom/Accordning';
import React, { useState } from 'react';
import { styled } from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const Services = ({ service_id = [], setFilter }) => {
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.service}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'services/search',
            method: 'post',
            body: {
               page: 1,
               pageSize: 10,
            },
         }),
   });
   return (
      <StyledServices>
         <Accordning
            defaultValue={0}
            className="services"
            padding="10px"
            isloading={isLoading}
            opions={[
               {
                  title: 'Services',
                  content: (
                     <div className="handle_container">
                        {data?.map((item, ind) => {
                           return (
                              <div key={ind} className="items">
                                 <Checkbox
                                    label={item._source.name}
                                    checked={service_id?.find((id) => id === item._id) ? true : false}
                                    onChange={() => {
                                       setFilter((prev) => ({
                                          ...prev,
                                          service_id: service_id?.find((id) => id === item._id)
                                             ? [...service_id.filter((s) => s !== item._id)]
                                             : [...service_id, item._id],
                                       }));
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
      </StyledServices>
   );
};

export default Services;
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
