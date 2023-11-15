import React from 'react';
import { useMutation } from '@tanstack/react-query';
// import { AiOutlineCloseCircle } from 'react-icons/ai';
import request from 'utils/request';
import ButtonComponent from 'components/library/Button';
import { useNavigate } from 'react-router-dom';
import messageAlert from 'utils/MessageAlert';
import { QRCode } from 'antd';
import styled from 'styled-components';

const SubscriptionActivate = ({ data }) => {
   const navigate = useNavigate();
   const { mutate, isLoading } = useMutation({
      mutationKey: ['subscription_active', data?.id],
      mutationFn: (body) => request({ mainUrl: window.urls.web, body: body, method: 'post', url: `subscription/${data?.id}/activate` }),
      onSuccess: () => {
         messageAlert('Хүсэлт амжилттай');
         navigate('/');
      },
   });

//    const { mutate: deleteSubmit, isLoading: finalLoad } = useMutation({
//       // enabled: !price.loading,
//       mutationKey: ['subscription'],
//       mutationFn: (body) => request({ mainUrl: window.urls.web, body: body, method: 'delete', url: `subscription/${data.webId}` }),
//       onSuccess: () => {
//          navigate('/plan');
//       },
//    });

   return (
      <Container>
         <QRCode
            size={200}
            errorLevel="M"
            value="https://www.admin.siro.mn/plan"
            iconSize={50}
            // icon="https://www.admin.siro.mn/img/siro.svg"
         />

         <div className="footer">
            {/* <ButtonComponent loading={finalLoad} icon={<AiOutlineCloseCircle />} onClick={() =>deleteSubmit({})} type="default" danger>Болиулах</ButtonComponent> */}
            <ButtonComponent loading={isLoading} onClick={() => mutate(null)}>
               Баталгаажуулах
            </ButtonComponent>
         </div>
      </Container>
   );
};

export default SubscriptionActivate;

const Container = styled.div`
   padding-top: 20px;
   display: flex;
   align-items: center;
   flex-direction: column;
   gap: 30px;
   .footer {
      padding: 15px 0px;
      width: 100%;
      display: flex;
      // justify-content: space-between;
      justify-content: end;
      button {
         display: flex;
         align-items: center;
         svg {
            font-size: 16px;
         }
      }
   }
`;
