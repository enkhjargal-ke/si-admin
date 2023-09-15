import React, { useEffect, useMemo, useState } from 'react';
import Tabs from 'components/custom/Tabs';
import request from 'miscs/request';
// import { QueryObserver } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import CountNotif from 'pages/storefront/forms/components/CountNotif';
import { coretypes } from 'miscs/enums';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';

const CustomLabel = ({ label, count }) =>{
   return(
      <StyledLabel>
         {label}
         <CountNotif fitItem count={count} />
      </StyledLabel>
   )
}

const StyledLabel = styled.div`
   display:flex;
   align-items:center;
   gap:10px;
`

const CollectionTabHeader = ({ data }) => {
   const { storeid, typeid, handle } = useParams();
   const navigate = useNavigate();
   const [current, setCurrent] = useState(data.path);
   // const [ countData, setCountData ] = useState(0)
   // const countData = queryData('formdata_count', typeid)

   // console.log(, "============")

   const query = useQuery({
      enabled:coretypes.ft === data.path && typeid !== 'new',
      queryKey: ['formdata_count', typeid],
      queryFn: () => request({ mainUrl: window.urls.elasticsearch, url: `/formdata/count/${typeid}`, restype:"elastic" }),
      // onSuccess:(resdata) => setCountData(resdata),
      refetchOnWindowFocus:true,
      refetchInterval:3000, //10sec
   })

   useEffect(() => {
      setCurrent(data.path);
   }, [data.path]);

   const onChange = (event) => {
      navigate(`/webspaces/${storeid}/${event}/${typeid}`);
      setCurrent(event);
   };

   const countData = useMemo(() =>{
      return query.data
   },[query.data])

   return (
      <Container>
         {typeid !== 'new' && !handle && <Tabs activeKey={current} 
         items={data?.tabs.map(item=>({ ...item, labelRender: (item.key === "formdata"&&coretypes.ft === data.path) ? <CustomLabel count={countData} label={item.label} /> : undefined }))} 
         onChange={onChange} />}
         <Outlet />
      </Container>
   );
};

export default CollectionTabHeader;

const Container = styled.div`
   padding-top: 10px;
`;

// const items = [
//    {
//       label: 'Контент удирдах',
//       key: 'collectiontype',
//    },
//    {
//       label: 'Контент оруулах',
//       key: 'collectiondata',
//    },
// ];
