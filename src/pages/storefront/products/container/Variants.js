import React, { useState } from 'react';
import styled from 'styled-components';
import { Table, Checkbox, Dialog, Button } from 'components/custom';
// import { initialAction } from 'utils/config/enums';
import { CardTitle } from '../ProductAction';
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi';
import { CommaPrice } from 'utils/CellRenders';
import VariantsAction from './VariantsAction';
import { SlPencil } from 'react-icons/sl';

export default function Variants(props) {
   const [isOpen, setIsOpen] = useState(false);

   // const rowAction = (name, condition, rowIndex) => {
   //    if (name === 'isDefault' && condition) {
   //       const newOne = data.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : { ...item, [name]: false }));
   //       setValue('variants', newOne);
   //       return;
   //    }

   //    const newOne = data.map((item, index) => (index === rowIndex ? { ...item, [name]: condition} : item));
   //    setValue('variants', newOne);
   // };

   // const rowClick = () => {
   //    setSelect({ isOpen: true });
   // };

   return (
      <StyledVariants>
         <div className="variant_header">
            <CardTitle className="title"> Бүтээгдэхүүний төрөл {props?.data?.length > 0 ? ` / ${props.data?.length}` : ``} </CardTitle>
            <Button onClick={() => setIsOpen(true)} variant="secondary" sizes="sm">
               Засварлах
            </Button>
         </div>

         <StyledContent className="variant_parent">
            <Table
               hideHead
               hidePagination
               hideAction
               additionalBtn={() => {
                  return (
                     <div onClick={() => setIsOpen(true)} className="action">
                        <SlPencil />
                     </div>
                  );
               }}
               action={() => setIsOpen(true)}
               data={props.data.map((el) => ({
                  ...el,
                  vname: Object.keys(el.options ?? {})
                     ?.map((item) => el.options?.[item])
                     .join(' | '),
               }))}
               columns={columnDef}
            />
         </StyledContent>

         <Dialog padding="0px" title={`${props.data.length > 0 ? `  ${props.data.length} /` : ``} Бүтээгдэхүүний төрөл`} width={1100} open={isOpen} onCancel={(e) => setIsOpen(e)}>
            <VariantsAction {...props} setIsOpen={setIsOpen} />
         </Dialog>
      </StyledVariants>
   );
}

// export default Variants;

const StyledContent = styled.div`
   max-height: 51.9vh;
   overflow-y: auto;
   overflow-x: hidden;
   .button_par {
      padding-top: 25px;
      display: flex;
      justify-content: flex-end;
   }
`;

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

const StyledCheck = styled.div`
   display: flex;
   justify-content: center;
`;

const columnDef = [
   {
      header: 'Үндсэн',
      accessorKey: 'isDefault',
      size: 80,
      enableSorting: false,
      cell: ({ getValue }) => {
         return (
            <StyledCheck>
               <Checkbox checked={getValue()} />
            </StyledCheck>
         );
      },
   },
   {
      header: 'Төрөл',
      accessorKey: 'vname',
      enableSorting: false,
   },
   {
      header: 'Төрөлийн үнэ',
      accessorKey: 'price',
      size: 120,
      enableSorting: false,
      cell: ({ getValue }) => {
         return (
            <StyledPrice>
               {CommaPrice(getValue())} <span className="price"> ₮</span>
            </StyledPrice>
         );
      },
   },
   // {
   //    header: 'SKU code',
   //    accessorKey: 'sku',
   //    size: 70,
   //    enableSorting: false,
   //    cell: ({ getValue }) => {
   //       return <StyledPrice>{CommaPrice(getValue())}</StyledPrice>;
   //    },
   // },
   {
      header: 'Үлдэгдэл',
      accessorKey: 'stock',
      size: 70,
      enableSorting: false,
      cell: ({ getValue }) => {
         return <StyledPrice>{CommaPrice(getValue())}</StyledPrice>;
      },
   },
   {
      header: 'Харагдац',
      accessorKey: 'isPublished',
      size: 70,
      enableSorting: false,
      cell: ({ getValue }) => {
         return <StyledStatus is_active={getValue() ? getValue()?.toString() : ``}>{getValue() ? <PiEyeLight className="active" /> : <PiEyeSlashLight />}</StyledStatus>;
      },
   },
];

const StyledPrice = styled.div`
   display: flex;
   justify-content: flex-end;
   gap: 10px;
   .custom_inp {
      input {
         text-align: right;
      }
   }
   .price {
      font-weight: 300;
      color: ${(props) => props.theme.lightTextColor};
      opacity: 0.8;
   }
   // svg {
   //    color: ${(props) => props.theme.lightTextColor};
   //    font-size: 18px;
   // }
`;

const StyledStatus = styled.div`
   display: flex;
   justify-content: center;
   svg {
      color: ${(props) => (props.is_active ? props.theme.mainColor : props.theme.lightTextColor)};
      font-size: 19px;
      cursor: pointer;
      &:hover {
         opacity: 0.8;
      }
   }
`;
