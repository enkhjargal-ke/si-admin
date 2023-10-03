import ButtonComponent from 'components/library/Button';
import SwitchComponent from 'components/library/Switch';
import React, { useEffect, useState } from 'react';
import messageAlert from 'miscs/MessageAlert';
import { useMutation } from '@tanstack/react-query';
import styled from 'styled-components';
import request, { queryData }  from 'miscs/request';
import { useParams } from 'react-router-dom';

const OtherService = () => {
   const { storeid } = useParams();
   const [ webData, setWebData ] = useState({})
   const web = queryData('web', storeid)
   const { isLoading, mutate } = useMutation({
      mutationKey: ['redeploy'],
      mutationFn: () => request({ mainUrl: window.urls.web, url: `web/redeploy/${storeid}`, method:"post" }),
      onSuccess: () =>{
        messageAlert('Хүсэлт амжилттай')
      }
   });

   const { isLoading:webLoad, mutate:webMutate } = useMutation({
      mutationKey: ['web'],
      mutationFn: (body) => request({ mainUrl: window.urls.web, body:body, url: `web/${storeid}`, method:"put" }),
      onSuccess: (resdata) =>{
        setWebData(resdata)
        messageAlert(`Preview mode ( ${resdata.previewModeOn?`ON`:`OFF`} )`)
      }
   });

   useEffect(() =>{
    setWebData(web)
   },[])

   const switchPreview = (e) =>{
        webMutate({ ...webData, previewModeOn:e })
   }

   return (
      <Container>
         <div className="btn_par">
            <div className="label">Redeploy</div>
            <div>
               <ButtonComponent loading={isLoading} onClick={mutate}>Redeploy</ButtonComponent>
            </div>
         </div>
         <div className="btn_par">
            <div className="label">Preview mode</div>
            <div>
               <SwitchComponent loading={webLoad} checked={webData.previewModeOn} onChange={switchPreview} />
            </div>
         </div>
      </Container>
   );
};

export default OtherService;

const Container = styled.div`
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
   padding: 30px 50px;
   display: flex;
   .btn_par {
      width: 50%;
      display: flex;
      flex-direction: column;
      gap: 10px;
   }
`;
