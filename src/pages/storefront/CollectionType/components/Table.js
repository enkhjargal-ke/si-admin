import React from 'react'
import { WrapperBox } from "miscs/elements/Styles"
import Table from "components/library/Table"
import { ActionButtons } from 'components/TableActions';
import styled from "styled-components";

const TableComponent = ({ data, columns = {}, handle, isLoading }) => {
    return (
        <WrapperBox>
            <Table
                loading={isLoading}
                columns={[...columns.columns.map(items => ({ ...items, })), { title: '', width:70, align:'center', fixed: 'right', key: 'action', render: (data) => <ActionButtons data={data} handle={handle} /> }]}
                dataSource={Array.isArray(data) ? data : []}
                // pagination={{ defaultPageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '20', '30'] }}
                onRow={(record) => {
                    if(handle){
                        return { onDoubleClick: () => handle(true, 'edit', record) };
                    }
                }}
                rowKey={(record) => record.id??record._id }
                // size='middle'
                size='large'
                pagination={false}
                // sorter={(items) => console.log(items)}
                // bordered
                // sticky={true}
                // scroll={{ x: 'calc(700px + 100%)', y: 450 }}
            />
        </WrapperBox>
    )
}

export default TableComponent



const ActionStyle = styled.div`
    display:flex;
    justify-content:flex-end;
`