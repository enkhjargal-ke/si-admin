import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import ActionIndex from './ActionIndex';
import StatusLists from './StatusLists';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';

const StatusPath = () => {
   const { data: publicStatus = [] } = useQuery({
      queryKey: [qKey.publicstatus],
      queryFn: () => request({ mainUrl: window.urls.order, url: 'status' }),
   });

   const { data = [] } = useQuery({
      queryKey: [qKey.orderstatus],
      queryFn: () => request({ mainUrl: window.urls.order, url: 'local-status' }),
   });

   const publicpaths = publicStatus
      ?.filter((item) => !data?.find((element) => element.status_key === item.key))
      ?.map((item) => ({ status_name: item.name, status_key: item.key, status_id: item.id, status_level: item.level }));

   return (
      <ReactFlowProvider>
         <StyledStatusPath>
            <ActionIndex combination={[...data, ...publicpaths]} />
            <StatusLists localpaths={data} publicpaths={publicpaths} />
         </StyledStatusPath>
      </ReactFlowProvider>
   );
};

export default StatusPath;

const StyledStatusPath = styled.div`
   height: 98dvh;
   width: 100%;
   padding: 25px 0px;
   display: grid;
   grid-template-columns: 1fr ${(props) => props.theme.leftMenuWidth}px;
   grid-gap: 30px;
`;
