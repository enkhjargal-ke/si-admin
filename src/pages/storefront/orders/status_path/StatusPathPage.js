import React, { useState } from 'react'
import { ReactFlowProvider } from 'reactflow'
import ConnectFlow from './connect/ConnectFlow'
import StatusLists from './StatusRightAction'
import { useQuery } from '@tanstack/react-query'
import styled from 'styled-components'
import request from 'utils/request'
import { qKey } from 'utils/config/queryKeys'
import ConnectList from './connect/ConnectList'
import PermissionWrapper, { permissionKey } from 'components/PermissionWrapper'

const StatusPath = () => {
   const [viewType, setViewType] = useState('flow')

   const { data: publicStatus = [] } = useQuery({
      queryKey: [qKey.publicstatus],
      queryFn: () => request({ mainUrl: window.urls.order, url: 'status' }),
   })

   const { data = [] } = useQuery({
      queryKey: [qKey.orderstatus],
      queryFn: () => request({ mainUrl: window.urls.order, url: 'local-status' }),
   })

   const publicpaths = publicStatus
      ?.filter((item) => !data?.find((element) => element.status_key === item.key))
      ?.map((item) => ({ status_name: item.name, status_key: item.key, status_id: item.id, status_level: item.level }))

   return (
      <ReactFlowProvider>
         <PermissionWrapper size="lg" accessKey={permissionKey.order_status}>
            <StyledStatusPath>
               <div className={`parent_sector  ${viewType === 'flow' ? `active_flow` : `active_list`}`}>
                  <div className={`child_sector flow `}>
                     <ConnectFlow combination={[...data, ...publicpaths]} />
                  </div>
                  <div className={`child_sector list`}>
                     <ConnectList combination={[...data, ...publicpaths]} />
                  </div>
               </div>
               <StatusLists setViewType={setViewType} viewType={viewType} />
            </StyledStatusPath>
         </PermissionWrapper>
      </ReactFlowProvider>
   )
}

export default StatusPath

const StyledStatusPath = styled.div`
   height: 95dvh;
   width: 100%;
   padding: 15px 0px;
   // padding-bottom: 25px;
   display: grid;
   grid-template-columns: 1fr ${(props) => props.theme.leftMenuWidth}px;
   grid-gap: 30px;
   .parent_sector {
      position: relative;
      overflow: hidden;
      .child_sector {
         transition: all 0.3s ease;
         position: absolute;
         width: 100%;
         height: 100%;
         top: 0;
         left: 0;
      }
      .flow {
         transform: translateX(0%);
      }
      .list {
         transform: translateX(-100%);
      }
   }
   .active_flow {
      .flow {
         transform: translateX(0%);
         opacity: 1;
      }
      .list {
         transform: translateX(-100%);
         opacity: 0;
      }
   }
   .active_list {
      .flow {
         transform: translateX(100%);
         opacity: 0;
      }
      .list {
         transform: translateX(0%);
         opacity: 1;
      }
   }
`
