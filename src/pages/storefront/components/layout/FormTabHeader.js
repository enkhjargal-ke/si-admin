// import React, { useEffect, useMemo, useState } from 'react';
// import Tabs from 'components/custom/Tabs';
// import request from 'utils/request';
// // import { QueryObserver } from '@tanstack/react-query';
// import { useQuery } from '@tanstack/react-query';
// import CountNotif from 'pages/storefront/form/components/CountNotif';
// import { coretypes } from 'utils/config/enums';
// import { Outlet, useNavigate, useParams, useOutletContext } from 'react-router-dom';
// import styled from 'styled-components';

// const CustomLabel = ({ label, count }) => {
//    return(
//       <StyledLabel>
//          {label}
//          <CountNotif fitItem count={count} />
//       </StyledLabel>
//    )
// }

// const StyledLabel = styled.div`
//    display:flex;
//    align-items:center;
//    gap:10px;
// `
// // delete hii avahaa avchaad
// const FormTabHeader = ({ data }) => {
//    const { mainPath } = useOutletContext()
//    const { storeid, typeid, handle } = useParams();
//    const navigate = useNavigate();
//    const [current, setCurrent] = useState(data.path);

//    const query = useQuery({
//       enabled:coretypes.ft === data.path && typeid !== 'new',
//       queryKey: ['formdata_count', typeid],
//       queryFn: () => request({ mainUrl: window.urls.mainservice, url: `/formdata/count/${typeid}` }),
//       // onSuccess:(resdata) => setCountData(resdata),
//       refetchOnWindowFocus:true,
//       refetchInterval:5000, //10sec
//    })

//    useEffect(() => {
//       setCurrent(data.path);
//    }, [data.path]);

//    const onChange = (event) => {
//       navigate(`/${mainPath}/${storeid}/content/${event}/${typeid}`);
//       setCurrent(event);
//    };

//    const countData = useMemo(() =>{
//       return query.data
//    },[query.data])

//    return (
//       <Container>
//          {typeid !== 'new' && !handle 
//          && <Tabs activeKey={current} items={data?.tabs.map(item=>({ ...item, labelRender: (item.key === "formdata") ? <CustomLabel count={countData} label={item.label} /> : undefined }))} onChange={onChange} />}
//          <Outlet />
//       </Container>
//    );
// };

// export default FormTabHeader;

// const Container = styled.div`
//    padding-top: 10px;
// `;

//###delete