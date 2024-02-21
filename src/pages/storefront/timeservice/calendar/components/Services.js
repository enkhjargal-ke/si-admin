import { useQuery } from '@tanstack/react-query';
import { Checkbox } from 'components/custom';
import Accordning from 'components/custom/Accordning';
import React from 'react';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';

const Services = ({ serviceIds = [], serviceId = '', onChange, selectFirst, ...props }) => {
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
         if (resdata.length > 0 && selectFirst) {
            onChange({ ...resdata[0]?._source, id: resdata[0]?._id });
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
                                 {props?.isMulti ? (
                                    <Checkbox
                                       label={item._source.name}
                                       checked={serviceIds?.find((id) => id === item._id) ? true : false}
                                       onChange={() => {
                                          onChange(
                                             serviceIds?.find((id) => id === item._id)
                                                ? [...serviceIds.filter((s) => s !== item._id)]
                                                : [...serviceIds, item._id]
                                          );
                                       }}
                                    />
                                 ) : (
                                    <Checkbox
                                       label={item._source.name}
                                       checked={serviceId?.includes(item._id)}
                                       onChange={() => {
                                          onChange({ ...item._source, id: item._id });
                                       }}
                                    />
                                 )}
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
