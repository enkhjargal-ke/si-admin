import Modal from 'components/library/Modal';
import React, { useState } from 'react';
import { IoMdAdd } from 'react-icons/io';
import { BiDotsHorizontalRounded } from 'react-icons/bi';
import { ButtonStyle } from 'utils/elements/Styles';
import SelectComponent from 'pages/storefront/content/collectiontype/SelectComponent';
import styled from 'styled-components';
import { GoTrash } from 'react-icons/go';
import { LuSettings } from 'react-icons/lu';
import { useGetCT } from 'utils/hooks/useQueries';
import { Popover, Skeleton } from 'components/custom';
import HandleContent from './HandleInputs';
import { useParams } from 'react-router-dom';
import CT from 'pages/storefront/content/components/assets/CT';

const initial = { name: null, fields: [] };

const CollectionType = ({ setCTActive }) => {
   const { typeid } = useParams();
   const [dataSource, setDataSource] = useState(initial);
   const [selectedInp, setSelectedInp] = useState({ isOpen: false });
   const [typeModal, setTypeModal] = useState(false);

   const handle = (cond, type, data) => {
      if (type === 'edit' || type === 'delete') {
         setSelectedInp({ isOpen: false, type: type, data: data });
         setTypeModal(true);
      } else {
         setSelectedInp({ isOpen: cond, type: type, data: data });
      }
   };

   const { isLoading } = useGetCT({
      qId: typeid,
      options: {
         onSuccess: (resdata) => {
            if (resdata?._source?.fields?.length === 0) {
               setCTActive(true);
               handle(true, 'add');
            }
            setDataSource({ _id: resdata?._id, ...resdata?._source });
         },
      },
   });

   return (
      <Container>
         <div className="items_parent">
            {isLoading ? (
               <Loading>
                  <Skeleton range={6} height="44px" width="100%" />
               </Loading>
            ) : (
               dataSource?.fields?.map((item, ind) => {
                  return (
                     <div key={ind} className="list_items">
                        <div onClick={() => handle(true, 'edit', item)} className="item">
                           <div className="icon_image">
                              <img src={CT[item.type]?.icon} alt="icon" />
                           </div>
                           <div className="one_line name">{item.label} </div>
                        </div>
                        <Popover side="left" align="center" content={<Actions data={item} action={handle} />}>
                           <div className="action">
                              <BiDotsHorizontalRounded />
                           </div>
                        </Popover>
                     </div>
                  );
               })
            )}
         </div>

         <div className="footer">
            <ButtonStyle onClick={() => handle(true, 'add')} className="v2">
               <IoMdAdd />
               Төрөл нэмэх
            </ButtonStyle>
         </div>

         <Modal
            title={dataSource.name}
            width={800}
            open={selectedInp.isOpen}
            onCancel={() => setSelectedInp({ isOpen: false })}
            footer={null}
         >
            <SelectComponent setSelectedInp={setSelectedInp} setTypeModal={setTypeModal} />
         </Modal>

         <Modal
            title={
               <ModalHeader>
                  <img src={CT[selectedInp?.data?.type]?.icon} alt="svgs" className="mdl_img" />
                  {CT[selectedInp?.data?.type]?.title}
               </ModalHeader>
            }
            width={500}
            open={typeModal}
            onCancel={() => setTypeModal(false)}
         >
            <HandleContent dataSource={dataSource} selected={selectedInp} setModalOpen={setTypeModal} />
         </Modal>
      </Container>
   );
};

export default CollectionType;

const Loading = styled.div`
   margin-top: 20px;
   display: flex;
   flex-direction: column;
   gap: 14px;
`;

const Container = styled.div`
   height: calc(100% - ${(props) => props.theme.routeHeader + 10}px);
   .items_parent {
      height: calc(100% - ${(props) => props.theme.routeHeader + 20}px);
      overflow-y: scroll;
      .list_items {
         display: flex;
         align-items: center;
         justify-content: space-between;
         gap: 15px;
         padding: 15px 25px;
         border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
         cursor: pointer;
         .item {
            display: flex;
            align-items: center;
            flex-grow: 1;
            max-width: 80%;
            gap: 15px;
            .icon_image {
               img {
                  width: 30px;
               }
            }
            .name {
               width: 80%;
               max-width: 80%;
               font-size: ${(props) => props.theme.fs2};
            }
         }
         .action {
            position: relative;
            z-index: 2;
            cursor: pointer;
            border-radius: 50%;
            z-index: 2;
            height: 30px;
            width: 30px;
            display: flex;
            color: ${(props) => props.theme.lightTextColor};
            align-items: center;
            justify-content: center;
            svg {
               font-size: 18px;
            }
         }
         &:hover {
            background-color: ${(props) => props.theme.lightMainColor};
            .action {
               background-color: ${(props) => props.theme.boxBackground};
               &:hover {
                  background-color: ${(props) => props.theme.mainColor};
                  svg {
                     color: #fff;
                  }
               }
            }
         }
      }
   }
   .footer {
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0px 20px;
      height: ${(props) => props.theme.routeHeader + 10}px;
      .v2 {
         padding-top: 8px;
         padding-bottom: 8px;
         svg {
            font-size: 18px;
         }
      }
   }
`;

const ModalHeader = styled.div`
   display: flex;
   align-items: center;
   gap: 15px;
   .mdl_img {
      width: 30px;
   }
`;

const Actions = ({ data, action }) => {
   return (
      <StyledAction>
         <div className="items" onClick={() => action(true, 'edit', data)}>
            <LuSettings />
            Төрөл засах
         </div>
         <div className="items" onClick={() => action(true, 'delete', data)}>
            <GoTrash />
            Төрөл устгах
         </div>
      </StyledAction>
   );
};

const StyledAction = styled.div`
   padding: 14px 0px;
   .items {
      padding: 10px 24px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: ${(props) => props.theme.fs2};
      svg {
         color: ${(props) => props.theme.lightTextColor};
         font-size: 17px;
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
