import React from 'react';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { SlArrowRight } from 'react-icons/sl';

const ContentWrapper = () => {
   const { storeid, typeid, handle } = useParams();
   const navigate = useNavigate();

   const { data = {} } = useQuery({
      queryKey: [qKey.ct, typeid],
      queryFn: () => request({ mainUrl: window.urls.mainservice, url: `/collection/ct/getCt`, method: 'post', body: { _id: typeid } }),
   });

   return (
      <StyledContent>
         <div className="route_header">
            <span onClick={() => navigate(`/webspaces/${storeid}/content`)} className="item">
               Контент
            </span>
            <span className="line">
               <SlArrowRight />
            </span>
            <span onClick={()=>navigate(`/webspaces/${storeid}/content/collectiondata/${typeid}`)} data-state={typeid && !handle} className="item">{data?._source?.name}</span>
            {handle ? (
               <>
                  <span className="line">
                     {' '}
                     <SlArrowRight />
                  </span>

                  <span data-state={!!handle} className="item">
                     Контент оруулах
                  </span>
               </>
            ) : null}
         </div>
         <Outlet />
      </StyledContent>
   );
};

export default ContentWrapper;

const StyledContent = styled.div`
   height:calc(100% - ${props=>props.theme.routeHeader}px);
   .route_header {
      // padding-top: 24px;
      // padding-bottom: 20px;
      height:${props=>props.theme.routeHeader}px;
      display: flex;
      align-items: center;
      gap: 12px;
      color: ${(props) => props.theme.lightTextColor};
      .item {
         user-select: none;
         cursor: pointer;
         font-size: ${(props) => props.theme.fs2};
         &:hover {
            color: ${(props) => props.theme.textColor};
         }
         &[data-state='true'] {
            color: ${(props) => props.theme.textColor};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
      }
      .line {
         svg {
            font-size: 10px;
         }
      }
   }
`;
