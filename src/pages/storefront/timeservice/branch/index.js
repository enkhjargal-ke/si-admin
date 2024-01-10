import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Header from 'components/layouts/Header';
import { useNavigate } from 'react-router-dom';
import { qKey } from 'utils/config/queryKeys';
import request from 'utils/request';
import { BiDotsHorizontalRounded } from 'react-icons/bi';
import { StyledCard, StyledCategory } from 'pages/storefront/products/category';
import { Skeleton } from 'components/custom';
import EmptyState from 'components/EmptyState';
import { Empty as EmptySVG } from 'components/svgs/advanced';
// import { Empty } from 'components/custom/assets/svgs';

const Branches = ({ name }) => {
   const navigate = useNavigate();
   const {
      data = [],
      isLoading,
   } = useQuery({
      queryKey: [`${qKey.branch}/list`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'branch/list',
            method: 'post',
            body: {
                page: 1,
                pageSize: 10,
            }
         }),
   });

   return (
      <StyledCategory>
         <Header title={name} onClick={() => navigate('new')} btntext={name + ' нэмэх'} />

         {!isLoading && data?.length === 0 ? (
            <EmptyState
               icon={<EmptySVG />}
               // action={() => setSelect({ isOpen: true, type: 'add' })}
               action={() => navigate('new')}
               title={`${name} байхгүй байна`}
               actionTitle={`Шинэ ${name}`}
            />
         ) : (
            <div className="card_parent">
               {isLoading ? (
                  <Skeleton range={3} width="100%" height="214px" />
               ) : (
                  data?.map((item, ind) => {
                     return (
                        <StyledCard bgImage={item._source?.image ?? null} key={ind} className="cards">
                           <div className="headers">
                              <div className={`active_tag ${item._source.is_open ? `publish_true` : ``}`}>
                                 {item._source.is_open ? `Нээлттэй` : `Хаалттай`}
                              </div>
                              <div
                                 onClick={() => navigate(item._id)}
                                 className="action"
                              >
                                 <BiDotsHorizontalRounded />
                              </div>
                           </div>
                           <div className="body_parent">
                              <div
                                 onClick={() => navigate(item._id)}
                                 className="name_title"
                              >
                                 <span className="text one_line">{item._source?.name} </span>
                              </div>
                              {/* <div className="empty">
                                 <Empty /> Хоосон байна
                              </div> */}
                           </div>
                        </StyledCard>
                     );
                  })
               )}
            </div>
         )}
      </StyledCategory>
   );
};
export default Branches;
