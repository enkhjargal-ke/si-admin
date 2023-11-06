import React, { useState } from 'react';
import { HeadTitle } from 'utils/elements/Styles';
import { useParams } from 'react-router-dom';
import request from 'utils/request';
import Modal from 'components/library/Modal';
import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import Resource from './Resource';
// import ConfigColors from './ConfigColors'
import Table from 'components/Table';
import SelectColor from './SelectColor';
// import { MailOutlined } from '@ant-design/icons';
// import Menu from "components/library/Menu"
import { Tabs } from 'components/custom';
import MainConfig from './MainConfig';
import SelectFont from './SelectFont';
import OtherService from './OtherService';

const initalModal = { isOpen: false, type: 'add', data: {} };

//daraa 3 handle function iig 1 bolgoj bolno
const Index = (props) => {
   const [modalOpen, setModalOpen] = useState(initalModal);
   const { storeid } = useParams();
   const { isLoading, isSuccess, data = {} } = useQuery({ queryKey: ['web', storeid], queryFn: () => request({ url: `web/${storeid}` }) });
   const [current, setCurrent] = useState('mainconfig');

   // console.log(data)
   // font deer link oruulah
   // "sans Sefif geh met ug oruulah"

   const handle = (isOpen, type, data) => {
      setModalOpen({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} });
   };

   return (
      <Container>
         <HeadTitle className="v2">
            <div className="text">{props.name}</div>
         </HeadTitle>
         {/* <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} /> */}
         <Tabs size="small" activeKey={current} items={items} onChange={(e) => setCurrent(e)} />
         {current === 'mainconfig' ? (
            <MainConfig parentData={data} isSuccess={isSuccess} setCurrent={setCurrent} />
         ) : current === 'others' ? (
            <OtherService />
         ) : (
            <>
               <Table
                  isLoading={isLoading}
                  handle={handle}
                  data={
                     isLoading
                        ? []
                        : data?.renderData
                        ? [...(data?.renderData[current] ?? []).map((prev, key) => ({ ...prev, id: key }))]
                        : null
                  }
                  TableData={Items[current]?.table}
                  btn={true}
               />
               <Modal
                  width={500}
                  title={items.find((item) => item.key === current)?.label}
                  open={modalOpen.isOpen}
                  onCancel={() => setModalOpen({ isOpen: false })}
               >
                  {Items[current].actionComp({ selected: modalOpen, parentData: data, handle: handle })}
               </Modal>
            </>
         )}
      </Container>
   );
};

export default Index;
// ant-menu-item ant-menu-item-selected ant-menu-item-only-child
const Container = styled.div`
   .v2 {
      padding: 20px 0px;
      .text {
         font-size: ${(props) => props.theme.fs5};
      }
   }
   .setting_parent {
      .resource_parent {
         .title {
            color: ${(props) => props.theme.textColor};
            font-size: 15px;
            font-weight: ${(props) => props.theme.fontSemiBold};
            padding-bottom: 15px;
         }
         .menu_par {
            border: 1px solid rgba(0, 0, 0, 0.1);
            .ant-menu {
               .ant-menu-submenu {
                  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
               }
               .ant-menu-item {
                  height: auto;
                  line-height: initial;
                  &:hover {
                     background-color: rgba(0, 0, 0, 0.01);
                  }
               }
               // .ant-menu-item-active{
               //   background-color:rgba(0,0,0,0.01);
               // }
            }
            .add_btn {
               cursor: pointer;
               display: flex;
               align-items: center;
               justify-content: center;
               gap: 10px;
               // border-top:1px solid rgba(0,0,0,0.1);
               height: 40px;
               line-height: 40px;
               font-size: 16px;
               font-weight: ${(props) => props.theme.fontBold};
               color: ${(props) => props.theme.mainColor};
               // color:#007eff;
               &:hover {
                  background-color: rgba(0, 0, 0, 0.037);
               }
               svg {
                  font-size: 28px;
               }
            }
         }
      }
   }
`;

export const CheckSubmit = ({ parentData, data, selected, mainKey }) => {
   let filterKey = mainKey === 'resource' ? 'url' : 'key';
   let bodyData;
   const temp = parentData.renderData[mainKey] ?? [];
   if (temp.find((item) => item?.[filterKey] === data?.[filterKey] && selected.data?.[filterKey] !== item[filterKey])) {
      return { success: false };
   }

   if (selected.type === 'delete') {
      bodyData = {
         renderData: { ...parentData.renderData, [mainKey]: temp.filter((item) => item[filterKey] !== selected.data?.[filterKey]) },
      };
   } else if (selected.type === 'edit') {
      bodyData = {
         renderData: {
            ...parentData.renderData,
            [mainKey]: [data, ...temp.filter((item) => item[filterKey] !== selected.data?.[filterKey])],
         },
      };
   } else {
      bodyData = { renderData: { ...parentData.renderData, [mainKey]: [...temp, data] } };
   }
   return { success: true, data: bodyData };
};

const Items = {
   resource: {
      actionComp: (props) => <Resource {...props} />,
      table: {
         columns: [
            {
               title: 'Төрөл',
               dataIndex: 'type',
               key: 'type',
            },
            {
               title: 'Холбоос (url)',
               dataIndex: 'url',
               key: 'url',
            },
         ],
      },
   },
   color: {
      actionComp: (props) => <SelectColor {...props} />,
      table: {
         columns: [
            {
               title: 'Нэрлэх',
               dataIndex: 'key',
               key: 'key',
            },
            {
               title: 'Өнгөний утга',
               dataIndex: 'value',
               key: 'value',
            },
         ],
      },
   },
   font: {
      actionComp: (props) => <SelectFont {...props} />,
      table: {
         columns: [
            {
               title: 'Нэрлэх',
               dataIndex: 'key',
               key: 'key',
            },
            {
               title: 'Фонтны утга',
               dataIndex: 'value',
               key: 'value',
            },
            {
               title: 'Холбоос (url)',
               dataIndex: 'url',
               key: 'url',
               render: (item) => {
                  return item.length > 30 ? `${item?.slice(0, 30)}...` : item;
               },
            },
         ],
      },
   },
};

const items = [
   {
      label: 'Үндсэн тохиргоо',
      key: 'mainconfig',
   },
   {
      label: 'Үндсэн өнгөнүүд',
      key: 'color',
   },
   {
      label: 'Үсэгний фонт',
      key: 'font',
   },
   {
      label: 'Вэбийн нэмэлт сан',
      key: 'resource',
   },
   {
      label: 'Бусад',
      key: 'others',
   },
];
