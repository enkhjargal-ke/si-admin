import React from 'react'
import { WrapperBox } from "miscs/elements/Styles"
import Table from "components/library/Table"
import Button from 'components/library/Button';
import { PlusOutlined } from "@ant-design/icons"
import { MdDelete, MdEdit } from "react-icons/md"
import styled from "styled-components";

const TableComponent = ({ data, TableData = {}, handle, isLoading, btn }) => {
    return (
        <WrapperBox>
            <Table 
                title={btn? () => <ActionStyle><Button onClick={() => handle(true, 'add', {})} type="primary" icon={<PlusOutlined />} >нэмэх</Button></ActionStyle> : () => null} 
                // bordered 
                loading={isLoading}
                rowKey={(record) => record.id}
                size='medium'
                columns={[ ...TableData.columns , {
                    title: '',
                    key: 'action',
                    render: (data) => (
                        <Container>
                            {/* <Button shape="circle" style={{border:`none`}} icon={<MdEdit />} />   */}
                            <div onClick={()=>handle(true, 'edit', data)} className='action'><MdEdit /></div>
                            <div onClick={()=>handle(true, 'delete', data)} className='action'><MdDelete /></div>
                        </Container>
                    ),
                }]}
                dataSource={Array.isArray(data) ? data : []}
            />
        </WrapperBox>
    )
}

export default TableComponent

const Container = styled.div`
    display:flex;
    width:100%;
    align-items:center;
    justify-content:center;
    gap:10px;
    .action{
        cursor:pointer;
        svg{
            // color:${props => props.theme.textColor};
            font-size:17px;
        }
        &:hover{
            svg{
                color:${props => props.theme.mainColor};
            }
        }
    }
`

const ActionStyle = styled.div`
    display:flex;
    justify-content:flex-end;
`

const columns = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        render: (text) => <a>{text}</a>,
    },
    {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
    },
    {
        title: 'Address',
        dataIndex: 'address',
        key: 'address',
    },
];


// const data = [
//     {
//         key: '1',
//         name: 'John Brown',
//         age: 32,
//         address: 'New York No. 1 Lake Park',
//         tags: ['nice', 'developer'],
//     },
//     {
//         key: '2',
//         name: 'Jim Green',
//         age: 42,
//         address: 'London No. 1 Lake Park',
//         tags: ['loser'],
//     },
//     {
//         key: '3',
//         name: 'Joe Black',
//         age: 32,
//         address: 'Sydney No. 1 Lake Park',
//         tags: ['cool', 'teacher'],
//     },
// ];