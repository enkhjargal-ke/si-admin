import Modal from 'components/library/Modal';
import Header from 'components/layouts/Header';
import { WrapperBox } from 'miscs/elements/Styles';
import { StoreCardStyle } from 'pages/general/LandingPage/index';
import React, { useEffect, useState } from 'react';
import HandleCollection from 'pages/storefront/CollectionType/collectiontype/HandleCollection';
import { VscAdd } from 'react-icons/vsc';
import { IoMdAdd } from 'react-icons/io';
import SelectComponent from 'pages/storefront/CollectionType/collectiontype/SelectComponent';
import styled from 'styled-components';
import { useMutation, useQuery } from '@tanstack/react-query';
import request, { useReFetch } from 'miscs/request';
import { useParams, useNavigate } from 'react-router-dom';
import { useLoad } from 'contexts/theme';
import HandleContent from './HandleInputs';
import Table from 'components/library/Table';
// import { usePrompt } from "miscs/useBlocker";
import { ActionButtons } from 'components/TableActions';
import { HeadTitle } from 'miscs/elements/Styles';
import { RiAddLine } from 'react-icons/ri';
import { MdEdit } from 'react-icons/md';
import { IoMdCheckmark } from 'react-icons/io';
import Button from 'components/library/Button';
import CT from 'pages/storefront/CollectionType/components/assets/CT';

const initial = { name: null, fields: [] };

// bugdiin refetch hiiguigeer response body goo butsaah ***
const CollectionType = () => {
   const { useLoading } = useLoad();
   const { typeid, storeid } = useParams();
   const {
      isLoading: loading,
      isRefetching,
      isSuccess,
      data = {},
   } = useQuery({
      queryKey: ['collection', typeid],
      queryFn: () =>
         request({
            mainUrl: window.urls.elasticsearch,
            url: `/collection/ct/getCt`,
            method: 'post',
            headerBody: { webId: storeid },
            body: { _id: typeid },
            restype: 'elastic',
         }),
      enabled: typeid !== 'new' && typeid !== 'fromMenu=true',
   });
   const navigate = useNavigate();
   const { isLoading, mutate } = useMutation({
      mutationFn: (body) =>
         request({
            restype: 'elastic',
            mainUrl: window.urls.elasticsearch,
            headerBody: { webId: storeid },
            url: `/collection/ct/createCt`,
            method: 'post',
            body: body,
         }),
   });
   const [dataSource, setDataSource] = useState(initial);
   const [modalOpen, setModalOpen] = useState(false);
   const [selectedInp, setSelectedInp] = useState({ isOpen: false });

   const [typeModal, setTypeModal] = useState(false);

   const resets = () => {
      navigate(`/webspaces/${storeid}/collectiontype/new`);
      setDataSource(initial);
      setSelectedInp({ isOpen: false });
   };

   useEffect(() => {
      setDataSource({ _id: data?._id, ...data?._source });
   }, [typeid, isSuccess, isRefetching]);

   useEffect(() => {
      if (typeid === 'fromMenu=true') {
         resets();
         setModalOpen(true);
      }
   }, [typeid]);

   const selectName = (data, edit) => {
      setDataSource((prev) => ({ name: data.name, fields: prev?.fields || [] }));
      setModalOpen(false);
      if (edit) return;
      setSelectedInp({ isOpen: true, type: 'add' });
   };

   const handle = (cond, type, data) => {
      if (type === 'delete' && !data.key) {
         setDataSource((prev) => ({ ...prev, fields: [...prev.fields.filter((item) => item.order !== data.order)] }));
      } else if (type === 'edit' || type === 'delete') {
         setSelectedInp({ isOpen: false, type: type, data: data });
         setTypeModal(true);
      } else {
         setSelectedInp({ isOpen: cond, type: type, data: data });
      }
   };

   const SubmitHandle = () => {
      useLoading(true);
      const newObj = {
         name: dataSource.name,
         fields: dataSource.fields.map((item, index) => ({ required: false, order: index + 1, label: item.label, type: item.type })),
      };
      mutate(newObj, {
         onSuccess: () => {
            useReFetch('collection');
            resets();
         },
         onSettled: () => useLoading(true),
      });
   };
   // usePrompt( 'Мэдээллээ хадаглана уу!', true );

   if (typeid !== 'new' && loading) return <Header initialLoad />;

   return (
      <Container>
         {dataSource.name ? (
            <ExistParent setModalOpen={setModalOpen} SubmitHandle={SubmitHandle} dataSource={dataSource} handle={handle} />
         ) : (
            <BlankComponent isLoading={isLoading} setModalOpen={setModalOpen} />
         )}

         <Modal
            destroyOnClose={true}
            title="Контент удирдах"
            width={500}
            open={modalOpen}
            onCancel={() => setModalOpen(false)}
            footer={null}
         >
            <HandleCollection storeid={storeid} selected={dataSource} selectName={selectName} />
         </Modal>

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
            footer={null}
         >
            <HandleContent
               dataSource={dataSource}
               storeid={storeid}
               setDataSource={setDataSource}
               selected={selectedInp}
               setModalOpen={setTypeModal}
            />
         </Modal>
      </Container>
   );
};

export default CollectionType;

const ModalHeader = styled.div`
   display: flex;
   align-items: center;
   gap: 15px;
   .mdl_img {
      width: 30px;
   }
`;

const ExistParent = ({ handle, dataSource, SubmitHandle, setModalOpen }) => {
   return (
      <ExistComponent>
         <HeadTitle className="header_v2">
            <div className="left">
               <div className="text">{dataSource.name}</div>
               <Button type="default" icon={<MdEdit />} onClick={() => setModalOpen(true)}>
                  {' '}
                  Засах
               </Button>
            </div>

            <div className="right">
               <Button className="add_field" type="default" icon={<RiAddLine />} onClick={() => handle(true, 'add', {})}>
                  Шинэ талбар Нэмэх
               </Button>
               <Button type="primary" icon={<IoMdCheckmark />} onClick={SubmitHandle}>
                  {' '}
                  Хадгалах
               </Button>
            </div>
         </HeadTitle>

         <WrapperBox>
            <Table
               dataSource={dataSource.fields}
               columns={[...columns, { title: '', key: 'action', render: (data) => <ActionButtons data={data} handle={handle} /> }]}
               pagination={false}
               rowKey={(record) => record.order}
            />
         </WrapperBox>

         <div onClick={() => handle(true, 'add', {})} className="add_btn">
            <div className="svg">
               <IoMdAdd />
            </div>
            <span className="text">Шинээр нэмэх</span>
         </div>
      </ExistComponent>
   );
};

const ExistComponent = styled.div`
   .header_v2 {
      padding:5px 0px 34px 0px;
      .left,
      .right {
         display: flex;
         align-items: center;
         gap: 15px;
      }
      .left {
         button {
            color: ${(props) => props.theme.lightTextColor};
            svg {
               color: ${(props) => props.theme.lightTextColor};
            }
         }
      }
      .right {
         .add_field {
            background-color: ${(props) => props.theme.lightMainColor};
            color: ${(props) => props.theme.mainColor};
            svg {
               color: ${(props) => props.theme.mainColor};
            }
         }
      }
   }
`;

const BlankComponent = ({ setModalOpen, isLoading }) => {
   return (
      <>
         <Header isLoading={isLoading} onClick={() => setModalOpen(true)} title="Шинээр үүсгэх" />
         <StoreCardStyle>
            <div onClick={() => setModalOpen(true)} className="add_card">
               <VscAdd />
               <span className="text">Шинээр үүсгэх</span>
            </div>
         </StoreCardStyle>
      </>
   );
};

const Container = styled.div`
   .add_btn {
      border-radius: 0px 0px ${(props) => props.theme.halfBorderRadius} ${(props) => props.theme.halfBorderRadius};
      background-color: ${(props) => props.theme.lightMainColor};
      padding: 20px 30px;
      display: flex;
      align-items: center;
      gap: 15px;
      cursor: pointer;
      .text {
         color: ${(props) => props.theme.mainColor};
         font-size: ${(props) => props.theme.fs2};
         font-weight: 600;
      }
      .svg {
         height: 2rem;
         width: 2rem;
         border-radius: 50%;
         display: flex;
         justify-content: center;
         align-items: center;
         background-color: ${(props) => props.theme.lightMainColor};
         svg {
            font-size: 20px;
            color: ${(props) => props.theme.mainColor};
         }
      }
   }
`;

const columns = [
   {
      title: 'Нэр',
      dataIndex: 'label',
      key: 'label',
      render: (item, data) => {
         return (
            <Render>
               <img src={CT[data.type]?.icon} alt="icon" />
               {item}
            </Render>
         );
      },
   },
   {
      title: 'Төрөл',
      dataIndex: 'type',
      key: 'type',
   },
];

const Render = styled.div`
   display: flex;
   align-items: center;
   gap: 15px;
   img {
      width: 33px;
   }
`;
