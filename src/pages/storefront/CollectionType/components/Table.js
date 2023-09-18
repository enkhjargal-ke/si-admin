import React from 'react';
import { WrapperBox } from 'miscs/elements/Styles';
import Table from 'components/library/Table';
import { ctypes } from 'miscs/enums';
import { ActionButtons, FTdataAction } from 'components/TableActions';
import { ImArrowDown2, ImArrowUp2 } from 'react-icons/im';
import styled, { keyframes } from 'styled-components';

const orders = {
   ascend: {
      Icon: ImArrowUp2,
   },
   descend: {
      Icon: ImArrowDown2,
   },
};

const forField = [ 'createdAt', 'updatedAt' ]
const aSortFD = [ 'stringInput', 'textArea', 'date', 'number' ]
const acceptedSort = [ ctypes.text, ctypes.richtext, ctypes.date, ctypes.float ]

const TableComponent = ({ data, columns = {}, handle, isLoading, setTableData, initialSort, cdtable }) => {

   const handleChange = (_, __, sorter) => {
      const sortType = sorter.order?.slice(0,sorter.order === "ascend"?3:4)

      if(sorter.column?.dataIndex){
         if(forField.includes(sorter.column?.dataIndex)){
            setTableData(prev=>({ ...prev, isRefetch: true, sort: { fields: [{ field:sorter.column?.dataIndex, order:sortType}] } }))
         }else{
            setTableData(prev=>({ 
               ...prev, isRefetch: true, 
               sort: { fields: [{ key:sorter.column?.dataIndex, type:sorter.column?.type, order:sortType}] } 
            }))
         }
      }else{
         setTableData(prev=>({ ...prev, isRefetch: true, sort: initialSort }))
      }
   };

   return (
      <WrapperBox custom_icon={true}>
         <Table
            loading={isLoading}
            columns={[
               ...columns.columns.map((item) => ({
                  ...item,
                  title: ({ sortColumns }) => {
                     const sortedColumn = sortColumns?.find(({ column }) => column.key === item.key);
                     const Order = orders[sortedColumn?.order];
                     return (
                        <HeaderStyle className="one_line">
                           {item.title}
                           {sortedColumn ? Order ? <Order.Icon /> : null : null}
                        </HeaderStyle>
                     );
                  },
                  sorter: cdtable ? acceptedSort.includes(item.type)&&item.key!=="status" : aSortFD.includes(item.type)
               })),
               {
                  title: '',
                  width: cdtable ? 120 : 70,
                  align: 'center',
                  fixed: 'right',
                  key: 'action',
                  render: (data) =>  cdtable ?<ActionButtons data={data} handle={handle} cdtable={cdtable} /> : <FTdataAction data={data} handle={handle} />,
               },
            ]}
            dataSource={Array.isArray(data) ? data : []}
            // pagination={{ defaultPageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '20', '30'] }}
            onRow={(record) => {
               if (handle) {
                  return { onDoubleClick: () => handle(true, 'edit', record) };
               }
            }}
            onChange={handleChange}
            rowKey={(record) => record.id ?? record._id}
            // size='middle'
            size="large"
            pagination={false}
            // sorter={(items) => console.log(items)}
            // bordered
            // sticky={true}
            // scroll={{ x: 'calc(700px + 100%)', y: 450 }}
         />
      </WrapperBox>
   );
};

const animate = keyframes`
    0% { transform:scale(0.6); opacity:0;  }
    60% { transform:scale(1.02); opacity:1; }
    100% { transform:scale(1); opacity:1; }
`;

export default TableComponent;

const HeaderStyle = styled.div`
   svg {
      font-size: 17px;
      color: ${(props) => props.theme.mainColor};
      position: absolute;
      right: 0;
      user-select: none;
      animation: ${animate} 0.3s ease;
   }
`;
