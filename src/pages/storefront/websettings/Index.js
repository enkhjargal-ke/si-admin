import React, { useState } from 'react'
import { HeadTitle } from 'miscs/elements/Styles'
import { useParams } from 'react-router-dom'
import request from 'miscs/request'
import Modal from "components/library/Modal"
import { useQuery } from '@tanstack/react-query'
import styled from 'styled-components'
import Resource from "./Resource"
// import ConfigColors from './ConfigColors'
import Table from "components/Table"
import SelectColor from './SelectColor'
import { MailOutlined } from '@ant-design/icons';
// import Menu from "components/library/Menu"
import { Tabs } from 'antd';
import MainConfig from './MainConfig'
import SelectFont from './SelectFont'

const initalModal = { isOpen: false, type: 'add', data: {} }

//daraa 3 handle function iig 1 bolgoj bolno
const Index = (props) => {
  const [modalOpen, setModalOpen] = useState(initalModal);
  const { storeid } = useParams()
  const { isLoading, isSuccess, data = {} } = useQuery({ queryKey: ['web', storeid], queryFn: () => request({ url: `web/${storeid}` }) })
  const [current, setCurrent] = useState('mainconfig');

  // console.log(data)
  // font deer link oruulah
  // "sans Sefif geh met ug oruulah"

  const handle = (isOpen, type, data) => {
    setModalOpen({ isOpen: isOpen, type: type ?? 'add', data: data ?? {} })
  }

  const onChange = (event) =>{
    setCurrent(event)
  }

  return (
    <Container>
      <HeadTitle><div className='text'>{props.name}</div></HeadTitle>
      {/* <Menu onClick={onClick} selectedKeys={[current]} mode="horizontal" items={items} /> */}
      <Tabs size="small" defaultActiveKey={current} items={items} onChange={onChange} />
      {current === "mainconfig" 
      ? <MainConfig parentData={data} isSuccess={isSuccess} /> 
      : <>
          <Table
            isLoading={isLoading}
            handle={handle}
            data={isLoading ? [] : data?.renderData ? [...(data?.renderData[current] ?? []).map((prev, key) => ({ ...prev, id: key }))] : null}
            TableData={Items[current]?.table}
            btn={true}
          />
          <Modal
            title={items.find(item => item.key === current)?.label}
            open={modalOpen.isOpen}
            footer={null}
            onCancel={() => setModalOpen({ isOpen: false })}
          >
            {Items[current].actionComp({ selected: modalOpen, parentData: data, handle: handle })}
          </Modal>
        </>
      }
      
    </Container>
  )
}

export default Index
// ant-menu-item ant-menu-item-selected ant-menu-item-only-child
const Container = styled.div`
  .setting_parent{
    .resource_parent{
      .title{
        color:${props => props.theme.textColor};
        font-size:15px;
        font-weight:500;
        padding-bottom:15px;
      }
      .menu_par{
        border:1px solid rgba(0,0,0,0.1);
        .ant-menu{
          .ant-menu-submenu{
            border-bottom:1px solid rgba(0,0,0,0.1);
          }
          .ant-menu-item{
            height: auto;
            line-height: initial;
            &:hover{
              background-color:rgba(0,0,0,0.01);
            }
          }
          // .ant-menu-item-active{
          //   background-color:rgba(0,0,0,0.01);
          // }
        }
        .add_btn{
          cursor:pointer;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:10px;
          // border-top:1px solid rgba(0,0,0,0.1);
          height: 40px;
          line-height: 40px;
          font-size:16px;
          font-weight:600;
          color:${props => props.theme.mainColor};
          // color:#007eff;
          &:hover{
            background-color:rgba(0,0,0,0.037);
          }
          svg{
            font-size:28px;
          }
        }
      }
    }
  }
`
// bugdiin 1 comp bolgoj bolvol bolgo
const Items = {
  // mainconfig: {
  //   actionComp: (props) => <MainConfig {...props} />,
  //   table: {
  //     columns: [
  //       {
  //         title: 'Вэбийн гарчиг',
  //         dataIndex: 'title',
  //         key: 'title',
  //       },
  //       {
  //         title: 'Вэбийн тайлбар',
  //         dataIndex: 'description',
  //         key: 'description',
  //       },
  //       {
  //         title: 'Үндсэн зураг',
  //         dataIndex: 'thumbnail',
  //         key: 'thumbnail',
  //       },
  //       {
  //         title: 'Жижиг зураг',
  //         dataIndex: 'thumbnail_sm',
  //         key: 'thumbnail_sm',
  //       },
  //     ]
  //   }
  // },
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
      ]
    }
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
      ]
    }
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
        },
      ]
    }
  }
}

const items = [
  {
    label: 'Үндсэн тохиргоо',
    key: 'mainconfig',
    icon: <MailOutlined />,
  },
  {
    label: 'Вэбийн нэмэлт сан',
    key: 'resource',
    icon: <MailOutlined />,
  },
  {
    label: 'Үндсэн өнгөнүүд',
    key: 'color',
    icon: <MailOutlined />,
  },
  {
    label: 'Үсэгний фонт',
    key: 'font',
    icon: <MailOutlined />,
  },
]