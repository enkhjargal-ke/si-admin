import React from 'react';
import styled from 'styled-components';
import { Table, Button } from 'components/custom';
import { CardTitle } from '../ProductAction';

const Variants = ({ data }) => {
   return (
      <StyledVariants>
         <div className="variant_header">
            <CardTitle className="title"> {data.length>0 ?`  ${data.length} /`:``} Бүтээгдэхүүний төрөл  </CardTitle>
            <Button variant="secondary" sizes="sm">
               Засварлах
            </Button>
         </div>
         <Table
            hideHead
            hidePagination
            data={data?.map((el) => ({
               ...el,
               visible: true,
               vname: Object.keys(el.options)
                  ?.map((item) => el.options[item])
                  .join(' | '),
            }))}
            columns={columnDef}
         />
      </StyledVariants>
   );
};

export default Variants;

const StyledVariants = styled.div`
   .variant_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-right: 25px;
      .title {
         border-bottom: none;
      }
   }
`;

const columnDef = [
   {
      header: 'Үндсэн',
      accessorKey: 'status',
      size: 60,
      enableSorting: false,
   },
   {
      header: 'Төрөл',
      accessorKey: 'vname',
      enableSorting: false,
   },
   {
      header: 'Төрөлийн үнэ',
      accessorKey: 'price',
      enableSorting: false,
   },
   // {
   //    header: 'Төлөв',
   //    accessorKey: 'status',
   //    enableSorting:false,
   // },
   {
      header: 'Харагдац',
      accessorKey: 'visible',
      enableSorting: false,
   },
];

// const data = [
//    {
//       variant: 'red | md | green',
//       price: 10000,
//       status: 'in stock',
//       visible: 'visible',
//    },
//    {
//       variant: 'red | md | green',
//       price: 10000,
//       status: 'in stock',
//       visible: 'visible',
//    },
//    {
//       variant: 'red | md | green',
//       price: 10000,
//       status: 'in stock',
//       visible: 'visible',
//    },
// ]
