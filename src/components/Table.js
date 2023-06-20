import React, { useState, useRef } from 'react'
import { SearchOutlined, ClearOutlined } from '@ant-design/icons';
import { WrapperBox } from "miscs/elements/Styles"
import Table from "components/library/Table"
import ButtonComp from 'components/library/Button';
import { PlusOutlined } from "@ant-design/icons"
import Highlighter from "react-highlight-words";
import { MdDelete, MdEdit } from "react-icons/md"
import styled from "styled-components";
import { Button, Input, Space } from 'antd';

const TableComponent = ({ data, TableData = {}, handle, isLoading, btn }) => {
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef(null);
    
    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };
    const handleReset = (clearFilters ) => {
        clearFilters();
        setSearchText('');
        // close()
    };
    const getColumnSearchProps = (dataIndex, render) =>{
        if(render) return {}
        return{
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
                <div style={{ padding: 8 }}
                    onKeyDown={(e) => e.stopPropagation()}
                >
                    <Input
                        ref={searchInput}
                        placeholder={`Search ${dataIndex}`}
                        value={selectedKeys[0]}
                        onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                        onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                        style={{ marginBottom: 8, display: 'block'  }}
                    />
                    <Space>
                        <Button
                            type="primary"
                            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
                            icon={<SearchOutlined />}
                            size="small"
                            style={{
                                width: 90,
                            }}
                        >
                            Хайх
                        </Button>
                        <Button
                            onClick={() => clearFilters && handleReset(clearFilters )}
                            size="small"
                            icon={<ClearOutlined />}
                            style={{
                                width: 90,
                            }}
                        >
                            Арилгах
                        </Button>
                   
                    </Space>
                </div>
            ),
            filterIcon: (filtered) => (
                <SearchOutlined
                    style={{
                        color: filtered ? '#1677ff' : undefined,
                    }}
                />
            ),
            onFilter: (value, record) =>record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
            onFilterDropdownOpenChange: (visible) => {
                if (visible) {
                    setTimeout(() => searchInput.current?.select(), 100);
                }
            },
            render: (text) =>{
                return(
                    searchedColumn === dataIndex ? (
                        <Highlighter
                            highlightStyle={{
                                backgroundColor: '#ffc069',
                                padding: 0,
                            }}
                            searchWords={[searchText]}
                            autoEscape
                            textToHighlight={text ? text.toString() : ''}
                        />
                    ) : ( text  )
                )
            }
               
        }
    };

    return (
        <WrapperBox>
            <Table
                loading={isLoading}
                title={btn ? () => <ActionStyle><ButtonComp onClick={() => handle(true, 'add', {})} type="primary" icon={<PlusOutlined />} >нэмэх</ButtonComp></ActionStyle> : false}
                columns={[...TableData.columns.map(items => ({ ...items,  ...getColumnSearchProps(items.key, items.render), sorter: items.render ? false : { compare: (a, b) => a[items.key]?.localeCompare(b[items.key]) } })), {
                    title: '',
                    key: 'action',
                    render: (data) => (
                        <Container>
                            <div onClick={() => handle(true, 'edit', data)} className='action'><MdEdit /></div>
                            <div onClick={() => handle(true, 'delete', data)} className='action'><MdDelete /></div>
                        </Container>
                    ),
                }]}
                dataSource={Array.isArray(data) ? data : []}
                onRow={(record) => {
                    return { onDoubleClick: () => handle(true, 'edit', record) };
                }}
                rowKey={(record) => record.id}
                size='medium'
                sorter={(items) => console.log(items)}
                onFilter={(value, filters) => filters.status.indexOf(value) === 0}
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