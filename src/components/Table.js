import React from 'react'
// import { SearchOutlined, CloseOutlined } from '@ant-design/icons';
import { WrapperBox } from "utils/elements/Styles"
import Table from "components/library/Table"
import { ActionButtons } from 'components/TableActions';
import ButtonComp from 'components/library/Button';
import { PlusOutlined } from "@ant-design/icons"
import styled from "styled-components";
// import { Button, Input, Space } from 'antd';

const initalSize = 7

const TableComponent = ({ data, TableData = {}, handle, isLoading, btn, additionbtn }) => {
    // const [ changed, setChanged ] = useState({ sort:false, filter:false })
    // const [tableKey, setTableKey] = useState(0);
    // const searchInput = useRef(null);

    // const handleSearch = (confirm) => confirm();
    
    // const handleReset = (clearFilters, confirm) => {
    //     clearFilters();
    //     handleSearch(confirm);
    // };

    // const resetFilters = () => {
    //     setTableKey(tableKey => tableKey + 1);
    //     setChanged({ sort:false, filter:false })
    // };

    // const getColumnSearchProps = (dataIndex, render) => {
    //     if (render) return {}
    //     return {
    //         filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
    //             <div
    //                 style={{ padding: 8 }}
    //                 onKeyDown={(e) => e.stopPropagation()}
    //             >
    //                 <Input
    //                     ref={searchInput}
    //                     placeholder={`Search ${dataIndex}`}
    //                     value={selectedKeys[0]}
    //                     onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
    //                     onPressEnter={() => handleSearch( confirm )}
    //                     style={{ marginBottom: 8, display: 'block' }}
    //                 />
    //                 <Space>
    //                     <Button
    //                         type="primary"
    //                         onClick={() => handleSearch( confirm )}
    //                         icon={<SearchOutlined />}
    //                         size="small"
    //                         style={{
    //                             width: 90,
    //                         }}
    //                     >
    //                         Хайх
    //                     </Button>
    //                     <Button
    //                         onClick={() => clearFilters && handleReset(clearFilters, confirm)}
    //                         size="small"
    //                         icon={<CloseOutlined />}
    //                         style={{
    //                             width: 90,
    //                         }}
    //                     >
    //                         Арилгах
    //                     </Button>

    //                 </Space>
    //             </div>
    //         ),
    //         filterIcon: (filtered) => (
    //             <SearchOutlined
    //                 style={{
    //                     color: filtered ? '#1677ff' : undefined,
    //                 }}
    //             />
    //         ),
    //         onFilter: (value, record) => record[dataIndex]?.toString().toLowerCase().includes(value.toLowerCase()),
    //         onFilterDropdownOpenChange: (visible) => {
    //             if (visible) {
    //                 setTimeout(() => searchInput.current?.select(), 100);
    //             }
    //         },
    //         render: (text) => text??''
    //     }
    // };

    // const handleChange = (_, filter, sort) => {
    //     setChanged({ sort: !!sort.order, filter: !!Object.keys(filter).find(item => filter[item] !== null) })
    // }

    return (
        <WrapperBox padding="10px">
            <Table
                loading={isLoading}
                title={btn
                    ? () => <ActionStyle><ButtonComp onClick={() => handle(true, 'add', {})} type="primary" icon={<PlusOutlined />} >нэмэх</ButtonComp></ActionStyle>
                    : () => <div >
                        {/* {(data?.length > 0 && (changed.sort || changed.filter)) && <ButtonComp style={{ fontSize: "12px", fontWeight: "500" }} size="small" icon={<CloseOutlined />} type="default" onClick={() => resetFilters()}> Цэвэрлэх</ButtonComp>} */}
                        </div>}
                columns={[...TableData.columns.map(items => ({ 
                    ...items, 
                    // title: () => {
                    //     return (
                    //        <div className="one_line">
                    //           {items.title}
                    //        </div>
                    //     );
                    //  },
                    // ...getColumnSearchProps(items.key, items.render), 
                    sorter: items.render ? false : { compare: (a, b) => a[items.key]?.localeCompare(b[items.key]) }
                })),
                { title: '', key: 'action', render: (data) => <ActionButtons data={data} handle={handle} Additionbtn={additionbtn} /> }
                ]}
                dataSource={Array.isArray(data) ? data : []}
                // total:1000,
                pagination={{ hideOnSinglePage:true, defaultPageSize: initalSize, showSizeChanger: true, pageSizeOptions: [initalSize, 10, 20, 30] }}
                onRow={(record) => {
                    if(handle){
                        return { onClick: () => handle(true, 'edit', record) };
                        // return { onDoubleClick: () => handle(true, 'edit', record) };
                    }
                }}
                rowKey={(record) => record.id??record._id }
                // size='middle'
                size='middle'
                // sorter={(items) => console.log(items)}
                onFilter={(value, filters) => filters.status.indexOf(value) === 0}
                // onChange={handleChange}
                // key={tableKey}
                // bordered
            />
        </WrapperBox>
    )
}

export default TableComponent



const ActionStyle = styled.div`
    display:flex;
    justify-content:flex-end;
`