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
      data = [
         {
            _source: {
               name: 'Branch 1',
               description: 'Branch 1 description',
               address: 'Branch 1 address',
               phone: 'Branch 1 phone',
               email: 'Branch1@email.com',
               latitude: '1234.1234',
               longitude: '-1234.1234',
               is_open: false,
               image: '',
               images: [],
            },
            _id: '123',
         },
      ],
      isLoading,
   } = useQuery({
      queryKey: [`${qKey.branch}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.branch,
            url: 'branch/search',
            method: 'post',
            body: {
               parentId: '0',
            },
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
