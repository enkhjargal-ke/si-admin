import React from 'react';
import Pagination from 'antd/lib/pagination';
import styled from 'styled-components';

const PaginationComp = ({ tableData, setTableData }) => {
   const Onchange = (number) => {
      setTableData((prev) => ({ ...prev, isRefetch:true, pagination: { ...prev.pagination, number: number } }));
   };

   const onShowSizeChange = (number, size) => {
      setTableData((prev) => ({ ...prev, isRefetch:true, pagination: { ...prev.pagination, size: size, number: number } }));
   };
   return (
      <Container>
         <Pagination
            hideOnSinglePage
            pageSize={tableData?.pagination?.size}
            current={tableData?.pagination?.number}
            total={tableData?.pagination?.total}
            showSizeChanger
            responsive
            showLessItems
            pageSizeOptions={[7, 12, 20,50, 100]}
            // size="small"
            locale={{ items_per_page: "хуудас"}}
            // showQuickJumper
            showTotal={(total) => `Нийт ${total} байна`}
            onChange={Onchange}
            onShowSizeChange={onShowSizeChange}
         />
      </Container>
   );
};

export default PaginationComp;

const Container = styled.div`
   padding:20px 0px;
   display:flex;
   justify-content:flex-end;
   .ant-pagination{
      color:${props=>props.theme.lightTextColor};
      .ant-pagination-item-link{
         color:${props=>props.theme.lightTextColor};
      }
      .ant-pagination-item{
         a{
            color:${props=>props.theme.lightTextColor};
         }
      }
      
      .ant-pagination-item-active{
         background-color:${props=>props.theme.boxBackground};
      }
      .ant-pagination-options{
         .ant-select-selector{
            background-color:${props=>props.theme.boxBackground};
            color:${props=>props.theme.lightTextColor};
         }
      }
   }
   
`
