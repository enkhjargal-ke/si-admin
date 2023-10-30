import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { HiArrowsPointingOut } from 'react-icons/hi2';
import EmptyState from 'components/EmptyState';
import { BiDotsHorizontalRounded } from 'react-icons/bi';
import { GoTrash } from 'react-icons/go';
import { LuSettings } from 'react-icons/lu';
import PopoverComponent from 'components/custom/Popover';
import { CollectionAdd } from 'components/svgs/advanced';
import Skeleton from 'components/custom/Skeleton';

const CardHome = ({ resdata, isLoading, setSelected, render }) => {
   const navigate = useNavigate();

   return (
      <>
         <div className="header_text">
            Нийт {render?.title.toLowerCase()} <span className="count">{resdata?.length ?? 0}</span>
         </div>
         {!isLoading && !resdata?.length && (
            <EmptyState
               icon={<CollectionAdd />}
               action={() => setSelected({ isOpen: true, type: 'add' })}
               title={`Анхны ${render?.title.toLowerCase()} үүсгэх`}
               actionTitle={`Шинэ ${render?.title.toLowerCase()}`}
            />
         )}
         <div className="card_parent">
            {isLoading ? (
               <Skeleton range={6} width="100%" height="110px" />
            ) : (
               resdata?.map((item, ind) => {
                  return (
                     <div key={ind} className="card_item">
                        <div className="item_parent" onClick={() => navigate(`${render.navUrl}/${item._id}`)}>
                           <div className="title">{render.type === 'form' ? item._source?.title : item._source?.name}</div>
                           <div className="createdat">Үүсгэсэн: {item._source?.createdAt?.slice(0, 10)}</div>
                        </div>
                        <PopoverComponent
                           side="top"
                           align="center"
                           content={<Actions render={render} data={item} setSelected={setSelected} />}
                        >
                           <div className="action">
                              <BiDotsHorizontalRounded />
                           </div>
                        </PopoverComponent>
                     </div>
                  );
               })
            )}
         </div>
      </>
   );
};

export default CardHome;

const Actions = ({ data, setSelected, render }) => {
   const navigate = useNavigate();

   return (
      <StyledAction>
         <div className="items" onClick={() => navigate(`${render.navUrl}/${data._id}`)}>
            <HiArrowsPointingOut /> {render?.title} нээх
         </div>

         <div className="items" onClick={() => setSelected({ isOpen: true, type: 'edit', data: data })}>
            <LuSettings /> {render?.title} засах
         </div>

         <div className="items" onClick={() => setSelected({ isOpen: true, type: 'delete', data: data })}>
            <GoTrash />
            {render?.title} устгах
         </div>
      </StyledAction>
   );
};

const StyledAction = styled.div`
   padding: 10px 0px;
   .items {
      padding: 10px 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 11px;
      font-size: ${(props) => props.theme.fs2};
      svg {
         font-size: 16px;
      }
      &:hover {
         color: ${(props) => props.theme.mainColor};
         background-color: ${(props) => props.theme.lightMainColor};
         svg {
            color: ${(props) => props.theme.mainColor};
         }
      }
   }
`;
