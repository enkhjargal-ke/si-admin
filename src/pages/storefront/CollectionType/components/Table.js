import React, { useState, useRef } from 'react'
import { SearchOutlined, CloseOutlined } from '@ant-design/icons';
import { WrapperBox } from "miscs/elements/Styles"
import Table from "components/library/Table"
import { ActionButtons } from 'components/TableActions';
import ButtonComp from 'components/library/Button';
import { PlusOutlined } from "@ant-design/icons"
import Highlighter from "react-highlight-words";
import styled from "styled-components";
import { Button, Input, Space } from 'antd';

const TableComponent = ({ data, TableData = {}, handle, isLoading, btn }) => {
    const [ changed, setChanged ] = useState({ sort:false, filter:false })
    const [searchText, setSearchText] = useState('');
    const [tableKey, setTableKey] = useState(0);
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef(null);

    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex);
    };
    const handleReset = (clearFilters, selectedKeys, confirm, dataIndex) => {
        clearFilters();
        handleSearch(selectedKeys, confirm, dataIndex);
        setSearchText('');
    };

    const resetFilters = () => {
        setTableKey(tableKey => tableKey + 1);
        setSearchText('')
        setChanged({ sort:false, filter:false })
    };

    const getColumnSearchProps = (dataIndex, render) => {
        if (render) return {}
        return {
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
                <div
                    style={{ padding: 8 }}
                    onKeyDown={(e) => e.stopPropagation()}
                >
                    <Input
                        ref={searchInput}
                        placeholder={`Search ${dataIndex}`}
                        value={selectedKeys[0]}
                        onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                        onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                        style={{ marginBottom: 8, display: 'block' }}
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
                            onClick={() => clearFilters && handleReset(clearFilters, selectedKeys, confirm, dataIndex)}
                            size="small"
                            icon={<CloseOutlined />}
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
            onFilter: (value, record) => record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
            onFilterDropdownOpenChange: (visible) => {
                if (visible) {
                    setTimeout(() => searchInput.current?.select(), 100);
                }
            },
            render: (text) => {
                return (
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
                    ) : (text)
                )
            }

        }
    };

    const handleChange = (e, filter, sort) => {
        setChanged({ sort: !!sort.order, filter: !!Object.keys(filter).find(item => filter[item] !== null) })
    }

    return (
        <WrapperBox>
            <Table
                loading={isLoading}
                title={btn
                    ? () => <ActionStyle><ButtonComp onClick={() => handle(true, 'add', {})} type="primary" icon={<PlusOutlined />} >нэмэх</ButtonComp></ActionStyle>
                    : () => <div >
                        {(data?.length > 0 && (changed.sort || changed.filter)) && <ButtonComp style={{ fontSize: "12px", fontWeight: "500" }} size="small" icon={<CloseOutlined />} type="default" onClick={() => resetFilters()}> Цэвэрлэх</ButtonComp>}
                        </div>}
                columns={[...TableData.columns.map(items => ({ ...items, ...getColumnSearchProps(items.key, items.render), sorter: items.render ? false : { compare: (a, b) => a[items.key]?.localeCompare(b[items.key]) } })),
                { title: '', width:70, align:'center', fixed: 'right', key: 'action', render: (data) => <ActionButtons data={data} handle={handle} /> }
                ]}
                dataSource={Array.isArray(data) ? data : []}
                pagination={{ defaultPageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '20', '30'] }}
                onRow={(record) => {
                    if(handle){
                        return { onDoubleClick: () => handle(true, 'edit', record) };
                    }
                }}
                rowKey={(record) => record.id??record._id }
                // size='middle'
                size='large'
                // sorter={(items) => console.log(items)}
                onFilter={(value, filters) => filters.status.indexOf(value) === 0}
                onChange={handleChange}
                key={tableKey}
                // bordered
                sticky={true}
                scroll={{
                    x: 'calc(700px + 50%)',
                    y: 240,
                  }}
            />
        </WrapperBox>
    )
}

export default TableComponent



const ActionStyle = styled.div`
    display:flex;
    justify-content:flex-end;
`