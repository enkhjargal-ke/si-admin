import React from 'react';
import Header from 'components/layouts/Header';
import { StyledCategory, StyledCard } from '../category';
// import { initialAction } from 'utils/config/enums';
// import Action from './Action';
import { useNavigate } from 'react-router-dom';
import { Skeleton } from 'components/custom';
import { BiDotsHorizontalRounded } from 'react-icons/bi';
import { Empty as EmptySVG } from 'components/svgs/advanced';
import { Empty } from 'components/custom/assets/svgs';
import EmptyState from 'components/EmptyState';
import request from 'utils/request';
import { useQuery } from '@tanstack/react-query';
import { qKey } from 'utils/config/queryKeys';
import { permissionKey } from 'components/PermissionWrapper'


const Collections = (props) => {
   const navigate = useNavigate()
   // const [select, setSelect] = useState(initialAction);
   const { data = [], isLoading } = useQuery({
      queryKey: [`${qKey.collection}/search`],
      queryFn: () =>
         request({
            mainUrl: window.urls.product,
            url: 'collection/search',
            method: 'post',
            // body: {
            //    parentId: '0',
            // },
         }),
   });

   return (
      <StyledCategory>
         <Header
            headerAsset={props.headerAsset}
            title={props.name}
            // onClick={() => setSelect({ isOpen: true, type: 'add' })}
            onClick={() => navigate('new')}
            btntext={props.name + ' нэмэх'}
            protectedKey={permissionKey.ecom_collection_create}
         />

         {!isLoading && data?.length === 0 ? (
            <EmptyState
               icon={<EmptySVG />}
               // action={() => setSelect({ isOpen: true, type: 'add' })}
               action={() => navigate('new')}
               title={`${props.name} байхгүй байна`}
               actionTitle={`Шинэ ${props.name}`}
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
                              <div className={`active_tag ${item._source.isPublished ? `publish_true` : ``}`}>
                                 {item._source.isPublished ? `Нээлттэй` : `Хаалттай`}
                              </div>
                              <div
                                 // onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: item._id, ...item._source } })}
                                 onClick={() => navigate(item._id)}
                                 className="action"
                              >
                                 <BiDotsHorizontalRounded />
                              </div>
                           </div>
                           <div className="body_parent">
                              <div
                                 // onClick={() => setSelect({ isOpen: true, type: 'edit', data: { id: item._id, ...item._source } })}
                                 onClick={() => navigate(item._id)}
                                 className="name_title"
                              >
                                 <span className="text one_line">{item._source?.name} </span>
                                 <span className="count"> {item._source.productIds?.length ?? 0} </span>
                              </div>
                              <div className="empty">
                                 <Empty /> Хоосон байна
                              </div>
                           </div>
                        </StyledCard>
                     );
                  })
               )}
            </div>
         )}

         {/* <Dialog padding="25px 0px" width={700} title={name} open={select.isOpen} onCancel={(e) => setSelect({ isOpen: e })}>
            <Action {...{ setSelect, select }} />
         </Dialog> */}
      </StyledCategory>
   );
};

export default Collections;
