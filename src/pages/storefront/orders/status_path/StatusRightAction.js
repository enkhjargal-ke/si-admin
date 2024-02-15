import React, { memo, useState } from 'react';
import styled from 'styled-components';
import { WrapperBox } from 'utils/elements/Styles';
import { useQuery } from '@tanstack/react-query';
import request from 'utils/request';
import { qKey } from 'utils/config/queryKeys';
import { PiTableFill } from 'react-icons/pi';
import { initialAction } from 'utils/config/enums';
import { Skeleton, Dialog } from 'components/custom';
import { TiFlowMerge } from 'react-icons/ti';
import { SwitchTab } from 'components/layouts/TopNav';
import { MdModeEdit } from 'react-icons/md';
import StatusAction from '../status/StatusAction';
// import { Accordian } from 'components/custom';

const StatusRightAction = ({ setViewType, viewType }) => {
   const [select, setSelect] = useState(initialAction);
   const { data: StatusData = [], isLoading } = useQuery({
      queryKey: [qKey.orderstatus], //JSON.stringify(pagination)
      queryFn: () =>
         request({
            mainUrl: window.urls.order,
            url: 'local-status',
         }),
   });

   const tableAction = (cond, _, rowData) => {
      setSelect({ isOpen: cond, type: 'edit', data: rowData });
   };

   return (
      <StyledStatus>
         <WrapperBox padding="20px 20px">
            <div className="action_line">
               <SwitchTab className="tab_v2">
                  <button onClick={() => setViewType('list')} className={`switchbtn ${viewType === 'list' ? `active` : ``}`}>
                     <PiTableFill />
                  </button>
                  <button onClick={() => setViewType('flow')} className={`switchbtn ${viewType === 'flow' ? `active` : ``}`}>
                     <TiFlowMerge />
                  </button>
               </SwitchTab>

               <div className="label">Харагдах байдал</div>
            </div>
         </WrapperBox>
         <WrapperBox padding="0px">
            <div className="title_parent">Бүртгэлтэй төлөвүүд</div>
            <div className="status_list">
               {isLoading ? (
                  <Skeleton range={8} height="36px" styles="margin-bottom:12px;" />
               ) : (
                  StatusData.map((item, index) => {
                     return (
                        <div key={index} className="list_item">
                           <div className="name_parent one_line">{item.status_name}</div>
                           <button onClick={() => tableAction(true, 'edit', item)} className="edit_btn">
                              <MdModeEdit />
                           </button>
                        </div>
                     );
                  })
               )}
            </div>
         </WrapperBox>

         <Dialog
            title={`Төлөв - ${select.data?.status_key}`}
            open={select.isOpen}
            onCancel={(e) => setSelect((prev) => ({ ...prev, isOpen: e }))}
         >
            <StatusAction selected={select} setSelect={setSelect} />
         </Dialog>
      </StyledStatus>
   );
};

export default memo(StatusRightAction);

const StyledStatus = styled.div`
   padding: 0px;
   display: flex;
   flex-direction: column;
   gap: 20px;
   .status_list {
      padding: 18px 0px;
      color: ${(props) => props.theme.lightTextColor};
      font-size: ${(props) => props.theme.fs};
      .list_item {
         padding: 0px 15px 0px 30px;
         height: 38px;
         display: grid;
         grid-template-columns: 1fr auto;
         align-items: center;
         cursor: pointer;
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         &:last-child {
            border-bottom: none;
         }
         .edit_btn {
            all: unset;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid ${(props) => props.theme.borderColor};
            border-radius: 50%;
            cursor: pointer;
            display: none;
            background-color: ${(props) => props.theme.boxBackground};
            &:hover {
               background-color: ${(props) => props.theme.lightMainColor};
            }
            svg {
               font-size: 14px;
               color: ${(props) => props.theme.mainColor};
            }
         }
         &:hover {
            background-color: ${(props) => props.theme.lightMainColor};
            .edit_btn {
               display: flex;
            }
            .name_parent {
               color: ${(props) => props.theme.textColor};
            }
         }
      }
   }
   .title_parent {
      padding: 18px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: ${(props) => props.theme.fs2};
      font-weight: ${(props) => props.theme.fontSemiBold};
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   }
   .action_line {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      grid-gap: 20px;
      .tab_v2 {
         .switchbtn {
            height: 35px;
            width: 40px;
            svg {
               font-size: 20px;
            }
         }
      }
      .label {
         font-weight: ${(props) => props.theme.fontSemiBold};
         font-size: ${(props) => props.theme.fs2};
      }
   }
`;
