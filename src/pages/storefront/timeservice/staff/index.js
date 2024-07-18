import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layouts/Header';
import EmptyState from 'components/EmptyState';
import { Empty as EmptySVG } from 'components/svgs/advanced';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import { Skeleton } from 'components/custom';
import styled from 'styled-components';
import { CustomUser } from 'components/svgs/advanced';
import { BiDotsHorizontalRounded } from 'react-icons/bi';
import { AiOutlineMail } from 'react-icons/ai';
import { GiSmartphone } from 'react-icons/gi';
import { LiaStoreSolid } from 'react-icons/lia';
const Staff = (props) => {
   const navigate = useNavigate();
   const {
      data = [],
      isLoading,
   } = useQuery({
      queryKey: [`${qKey.staff}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'staff/search',
            method: 'post',
         }),
   });
   return (
      <StyledContainer>
         <Header headerAsset={props?.headerAsset} title={props.name} onClick={() => navigate('new')} btntext={props.name + ' нэмэх'} />
         {!isLoading && data?.length === 0 ? (
            <EmptyState icon={<EmptySVG />} action={() => navigate('new')} title={`${props.name} байхгүй байна`} actionTitle={`Шинэ ${props.name}`} />
         ) : (
            <div className="card_parent">
               {isLoading ? (
                  <Skeleton range={3} width="100%" height="214px" />
               ) : (
                  data?.map((item, ind) => {
                     return (
                        <div key={ind} className="cards">
                           <div className="cards-wrap">
                              <div className="top">
                                 <div className="avatar">
                                    {item._source.image === '' ? <CustomUser /> : <img src={item._source.image} />}
                                 </div>
                                 <div onClick={() => navigate(item._id)} className="action">
                                    <BiDotsHorizontalRounded />
                                 </div>
                              </div>
                              <div className="item name">
                                 {item._source?.firstname} {item._source?.lastname}
                              </div>
                              <div className="item">
                                 <AiOutlineMail /> <span>{item._source?.email}</span>
                              </div>
                              <div className="item">
                                 <GiSmartphone /> <span>{item._source?.phone}</span>
                              </div>
                              <div className="item">
                                 <LiaStoreSolid /> <span>{item._source.branch_data?.name}</span>
                              </div>
                           </div>
                        </div>
                     );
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
         background-color: ${(props) => props.theme.boxBackground};
         padding: 24px 30px 30px;
         min-height: 250px;
         height: 100%;
         box-sizing: border-box;
         border-radius: 8px;
         .cards-wrap {
            display: flex;
            flex-direction: column;
            .top {
               display: flex;
               justify-content: space-between;
               .avatar {
                  align-items: center;
                  border-radius: 30px;
                  display: flex;
                  height: 48px;
                  width: 48px;
                  justify-content: center;
                  outline: 0;
                  overflow: hidden;
                  // background: #e7f0ff;
                  img,
                  svg {
                     width: 100%;
                     height: 100%;
                  }
               }
               .action {
                  cursor: pointer;
                  border-radius: 50%;
                  height: 32px;
                  width: 32px;
                  display: flex;
                  color: #fff;
                  align-items: center;
                  justify-content: center;
                  background-color: ${(props) => props.theme.boxBackground};
                  border: 1px solid ${(props) => props.theme.borderColor};
                  svg {
                     color: #fff;
                     font-size: 23px;
                     color: ${(props) => props.theme.mainColor};
                  }
                  &:hover {
                     background-color: ${(props) => props.theme.mainColor};
                     svg {
                        color: #fff;
                     }
                  }
               }
            }
            .name {
               margin-top: 20px;
               font-size: 18px;
               font-weight: 700;
               line-height: 24px;
            }
            .item {
               display: flex;
               gap: 6px;
               margin-top: 20px;
               svg {
                  width: auto;
                  height: 14px;
               }
               span {
                  display: flex;
                  font-size: 14px;
                  line-height: 14px;
               }
            }
         }
      }
   }
`;
export const StyledCard = styled.div``;
