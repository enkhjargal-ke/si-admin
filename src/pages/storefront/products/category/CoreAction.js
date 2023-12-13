import React, { useEffect, useState } from 'react';
import CategoryAction from './CategoryAction';
// import request from 'utils/request';
// import { useQuery } from '@tanstack/react-query';
// import { qKey } from 'utils/config/queryKeys';
import styled from 'styled-components';
import { initialAction } from 'utils/config/enums';

const CoreAction = ({ setSelect, select }) => {
   const [selected, setSelected] = useState(initialAction);
   const [pathinfo, setPathInfo] = useState({});


   // const { isLoading: fetchLoad, data: dataOne } = useQuery({
   //    enabled: Boolean(select?.data?.id),
   //    queryKey: [`${qKey.catAncestor}/${select?.data?.id}`],
   //    queryFn: () =>
   //       request({
   //          mainUrl: window.urls.product,
   //          url: `category/tree/ancestor?id=QxBCYYwBEqrO9ltJWfu4`,
   //       }),
   //    onSuccess: (resdata) => {
   //       console.log(resdata, "----------->")
   //       // reset({ ...resdata?._source, id: resdata?._id });
   //       // setPathInfo((prev) => ({ ...prev, [resdata?._source?.depth]: resdata }));
   //    },
   // });


   useEffect(() => {
      if (Object.keys(pathinfo)?.length === 0) {
         setSelected(select);
         return;
      }
   }, [select.isOpen]);

   function selectAction({ isCancel, ...rest }) {
      if (isCancel) {
         setSelect({ isOpen: false });
         return;
      }

      setSelected({ ...rest, data: rest.type === 'add' ? {} : { id: rest.data?._id } });
      setPathInfo((prev) => ({ ...prev, [Object.keys(pathinfo)?.length]: rest.type === 'add' ? {} : rest.data?._id }));
   }

   function NavLink(count) {
      let num = 0;
      let obj = {};
      while (num <= count) {
         obj[num] = pathinfo[num];
         num++;
      }

      if (count === 0) {
         setSelected(select);
      } else {
         setSelected({ isOpen: true, type: 'edit', data: { id: pathinfo[count]?._id } });
      }

      setPathInfo(obj);
   }

   return (
      <StyledCore>
         {pathinfo[1] && (
            <div className="path_header">
               <div
                  onClick={() => NavLink(0)}
                  className={`list_item ${pathinfo[0]?._source?.depth === Object.keys(pathinfo)?.length - 1 ? `active_item` : ``}`}
               >
                  {pathinfo[0]?._source?.name}
               </div>
               <span className="slash">/</span>
               <div
                  onClick={() => NavLink(1)}
                  className={`list_item ${pathinfo[1]?._source?.depth === Object.keys(pathinfo)?.length - 1 ? `active_item` : ``}`}
               >
                  {pathinfo[1]?._source?.name ? pathinfo[1]?._source?.name : <>...</>}
               </div>

               {pathinfo[2] && (
                  <>
                     <span className="slash">/</span>
                     <div
                        onClick={() => NavLink(2)}
                        className={`list_item ${pathinfo[2]?._source?.depth === Object.keys(pathinfo)?.length - 1 ? `active_item` : ``}`}
                     >
                        {pathinfo[2]?._source?.name ? pathinfo[2]?._source?.name : <>...</>}
                     </div>
                  </>
               )}
            </div>
         )}
         <CategoryAction {...{ selectAction, setPathInfo, pathinfo, selected, NavLink }} />
      </StyledCore>
   );
};

export default CoreAction;

const StyledCore = styled.div`
   .path_header {
      padding: 15px 25px;
      padding-bottom:30px;
      color: ${(props) => props.theme.lightTextColor};
      display: flex;
      align-items: center;
      gap: 10px;
      .list_item {
         cursor: pointer;
         &:hover {
            color: ${(props) => props.theme.textColor};
         }
      }
      .active_item {
         color: ${(props) => props.theme.textColor};
         font-weight: ${(props) => props.theme.fontSemiBold};
      }
      .slash {
         font-weight: 400;
         font-size: 17px;
         opacity: 0.5;
      }
   }
`;
