import React from 'react';
import styled from 'styled-components';
import { Table, Checkbox, TextInput, Switch } from 'components/custom';
// import { initialAction } from 'utils/config/enums';
import { CardTitle } from '../ProductAction';
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi';
import { CommaPrice, CommaToPrice } from 'utils/CellRenders';

export default function Variants({ setValue, data, skipKeys = [] }) {
   // const [select, setSelect] = useState(initialAction);

   const rowAction = (name, condition, rowIndex) => {
      if (name === 'isDefault' && condition) {
         const newOne = data.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : { ...item, [name]: false }));
         setValue('variants', newOne);
         return;
      }

      const newOne = data.map((item, index) => (index === rowIndex ? { ...item, [name]: condition} : item));
      setValue('variants', newOne);
   };

   // const rowClick = () => {
   //    setSelect({ isOpen: true });
   // };

   return (
      <StyledVariants>
         <div className="variant_header">
            <CardTitle className="title">  Бүтээгдэхүүний төрөл {data?.length > 0 ? ` / ${data?.length}` : ``} </CardTitle>
            {/* <Button onClick={() => setSelect({ isOpen: true })} variant="secondary" sizes="sm">
               Засварлах
            </Button> */}
         </div>

         <StyledContent className="variant_parent">
            <Table
               editable
               hideHead
               hidePagination
               data={data.map((el) => ({
                  ...el,
                  rowAction: rowAction,
                  vname: Object.keys(el.options ?? {})
                     ?.map((item) => el.options?.[item])
                     .join(' | '),
               }))}
               columns={columnDef?.filter(item => !skipKeys.includes(item.accessorKey))}
            />
            {/* <div className="button_par">
                  <Button onClick={() => setSelect((prev) => ({ ...prev, isOpen: false }))}> Дуусгах</Button>
               </div> */}
         </StyledContent>

         {/* <Table
            hideHead
            hidePagination
            rowClick={rowClick}
            data={data?.map((el) => ({
               ...el,
               vname: Object.keys(el.options)
                  ?.map((item) => el.options[item])
                  .join(' | '),
            }))}
            columns={columnDef}
         /> */}
         {/* <Dialog
            title={`${data.length > 0 ? `  ${data.length} /` : ``} Бүтээгдэхүүний төрөл`}
            width={900}
            open={select.isOpen}
            onCancel={(e) => setSelect({ isOpen: e })}
         >
            <StyledContent className="variant_parent">
               <Table
                  editable
                  hideHead
                  hidePagination
                  data={data?.map((el) => ({
                     ...el,
                     rowAction: rowAction,
                     vname: Object.keys(el.options)
                        ?.map((item) => el.options[item])
                        .join(' | '),
                  }))}
                  columns={columnDef}
               />
               <div className="button_par">
                  <Button onClick={() => setSelect((prev) => ({ ...prev, isOpen: false }))}> Дуусгах</Button>
               </div>
            </StyledContent>
         </Dialog> */}
      </StyledVariants>
   );
}

// export default Variants;

const StyledContent = styled.div`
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
      size: 60,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return (
            <StyledCheck>
               <Checkbox checked={getValue()} onChange={() => (row.original?.rowAction ? row.original?.rowAction('isDefault', true, row.index) : null)} />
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
      cell: ({ row, getValue }) => {
         if (row.original?.rowAction) {
            return (
               <StyledPrice>
                  <TextInput
                     // className="custom_inp"
                     // type="number"
                     name="price"
                     addonAfter="₮"
                     isNumeric
                     sizes="sm"
                     onlyInp
                     value={getValue() ?? ''}
                     onChange={(name, value) => row.original?.rowAction(name, CommaToPrice(value), row.index)}
                  />{' '}
               </StyledPrice>
            );
         }
         return (
            <StyledPrice>
               {' '}
               {CommaPrice(getValue())} <span className="price"> ₮</span>
            </StyledPrice>
         );
      },
   },
   {
      header: 'SKU code',
      accessorKey: 'sku',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         if (row.original?.rowAction) {
            return (
               <StyledPrice>
                  <TextInput name="sku" sizes="sm" onlyInp value={getValue() ?? ''} onChange={(name, value) => row.original?.rowAction(name, value, row.index)} />{' '}
               </StyledPrice>
            );
         }
         return <StyledPrice>{CommaPrice(getValue())}</StyledPrice>;
      },
   },
   {
      header: 'Үлдэгдэл',
      accessorKey: 'stock',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         if (row.original?.rowAction) {
            return (
               <StyledPrice>
                  <TextInput type="number" name="stock" sizes="sm" onlyInp value={getValue() ?? ''} onChange={(name, value) => row.original?.rowAction(name, value, row.index)} />{' '}
               </StyledPrice>
            );
         }
         return <StyledPrice>{CommaPrice(getValue())}</StyledPrice>;
      },
   },
   {
      header: 'Can supply',
      accessorKey: 'canSupply',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         function clickAction(condition) {
            if (!row.original?.rowAction) return;

            row.original?.rowAction('canSupply', condition, row.index);
         }

         return <Switch checked={getValue()} onChange={clickAction} />;
      },
   },
   {
      header: 'Харагдац',
      accessorKey: 'isPublished',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         function clickAction(condition) {
            if (!row.original?.rowAction) return;

            row.original?.rowAction('isPublished', condition, row.index);
         }

         return (
            <StyledStatus is_active={getValue() ? getValue()?.toString() : ``}>
               {getValue() ? <PiEyeLight className="active" onClick={() => clickAction(false)} /> : <PiEyeSlashLight onClick={() => clickAction(true)} />}
            </StyledStatus>
         );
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
