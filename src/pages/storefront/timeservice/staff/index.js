import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import EmptyState from 'components/EmptyState';
import { Empty as EmptySVG } from 'components/svgs/advanced';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import { Skeleton } from 'components/custom';
import { styled } from 'styled-components';
import { CustomUser } from 'components/svgs/advanced';

const Staff = ({ name }) => {
   const navigate = useNavigate();
   const {
      data = [
         {
            _source: {
               firstname: 'Firstname',
               lastname: 'Lastname',
               email: 'test@test.test',
               phone: '0123456789',
               image: 'https://example.com',
               branch_id: 'Branch ID',
            },
            _id: '123',
         },
      ],
      isLoading,
   } = useQuery({
      queryKey: [`${qKey.staff}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.staff,
            url: 'staff/search',
            method: 'post',
            body: {
               parentId: '0',
            },
         }),
   });
   return (
      <StyledContainer>
         <Header title={name} onClick={() => navigate('new')} btntext={name + ' нэмэх'} />
         {!isLoading && data?.length === 0 ? (
            <EmptyState icon={<EmptySVG />} action={() => navigate('new')} title={`${name} байхгүй байна`} actionTitle={`Шинэ ${name}`} />
         ) : (
            <div className="card_parent">
               {isLoading ? (
                  <Skeleton range={3} width="100%" height="214px" />
               ) : (
                  data?.map((item, ind) => {
                     return <div key={ind} className="cards">
                        
                     </div>;
                  })
               )}
            </div>
         )}
      </StyledContainer>
   );
};
export default Staff;

export const StyledContainer = styled.div`
   //    min-width: 870px;
   .card_parent {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      //   @media (min-width: 1700px) {
      //      grid-template-columns: repeat(4, 1fr);
      //   }
      grid-gap: 30px;
      margin-bottom: 40px;
      .cards {
         max-width: 100%;
         background: #fff;
         padding: 24px 30px 30px;
         min-height: 390px;
         height: 100%;
         box-sizing: border-box;
         border-radius: 8px;
      }
   }
`;
export const StyledCard = styled.div``;
