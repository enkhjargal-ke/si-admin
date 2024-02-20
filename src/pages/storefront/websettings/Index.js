import React, { useState } from 'react';
import { HeadTitle } from 'utils/elements/Styles';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import Resource from './Resource';
// import ConfigColors from './ConfigColors'
// import Table from 'components/Table';
import SelectColor from './SelectColor';
import { Tabs, Button, Dialog, Checkbox, Table } from 'components/custom';
import { getWeb } from 'pages/general/components/useQueryFn';
import MainConfig from './MainConfig';
// import TableComponent from 'components/custom/Table';
import SelectFont from './SelectFont';
import OtherService from './OtherService';
import { IoAdd } from 'react-icons/io5';

const initalModal = { isOpen: false, type: 'add', data: {} };

//daraa 3 handle function iig 1 bolgoj bolno
const Index = (props) => {
   const [modalOpen, setModalOpen] = useState(initalModal);
   const { storeid } = useParams();
   const { isLoading, isSuccess, data = {} } = getWeb({ storeid: storeid });
   const [current, setCurrent] = useState('mainconfig'); //mainconfig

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
                  loading={isLoading}
                  columns={Items[current]?.table?.columns}
                  action={handle}
                  headAction={
                     <Button sizes="md" onClick={() => handle(true, 'add')} fullradius icon={<IoAdd />}>
                        Нэмэх
                     </Button>
                  }
                  data={
                     isLoading
                        ? []
                        : data?.renderData
                        ? [...(data?.renderData[current] ?? []).map((prev, key) => ({ ...prev, id: key }))]
                        : []
                  }
               />
               <Dialog
                  width={500}
                  title={items.find((item) => item.key === current)?.label}
                  open={modalOpen.isOpen}
                  onCancel={() => setModalOpen({ isOpen: false })}
               >
                  {Items[current].actionComp({ selected: modalOpen, parentData: data, handle: handle })}
               </Dialog>
            </>
         )}
      </Container>
   );
};

export default Index;

const Items = {
   resource: {
      actionComp: (props) => <Resource {...props} />,
      table: {
         columns: [
            {
               header: 'Төрөл',
               accessorKey: 'type',
            },
            {
               header: 'Холбоос (url)',
               accessorKey: 'url',
            },
         ],
      },
   },
   color: {
      actionComp: (props) => <SelectColor {...props} />,
      table: {
         columns: [
            {
               header: 'Нэрлэх',
               accessorKey: 'key',
            },
            {
               header: 'Өнгөний утга',
               accessorKey: 'value',
               cell: ({ row }) => {
                  return (
                     <StyledCoolor bgcolor={row?.original?.value}>
                        <div className="color" /> {row?.original?.value}
                     </StyledCoolor>
                  );
               },
            },
         ],
      },
   },
   font: {
      actionComp: (props) => <SelectFont {...props} />,
      table: {
         columns: [
            {
               header: 'Үндсэн',
               accessorKey: 'isDefault',
               size: 50,
               cell: ({ getValue }) => {
                  return <Checkbox size="sm" checked={getValue()} />;
               },
            },
            {
               header: 'Нэрлэх',
               accessorKey: 'key',
            },
            {
               header: 'Фонтны утга',
               accessorKey: 'value',
            },
            {
               header: 'Холбоос (url)',
               accessorKey: 'url',
               cell: ({ row }) => {
                  return row?.original?.url?.length > 30 ? `${row?.original?.url?.slice(0, 30)}...` : row?.original?.url;
               },
            },
         ],
      },
   },
};

const StyledCoolor = styled.div`
   display: flex;
   align-items: center;
   gap: 10px;
   .color {
      width: 20px;
      height: 20px;
      background-color: ${(props) => props.bgcolor ?? '#000'};
      border-radius: 50%;
   }
`;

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
      label: 'Вебийн нэмэлт сан',
      key: 'resource',
   },
   {
      label: 'Бусад',
      key: 'others',
   },
];
