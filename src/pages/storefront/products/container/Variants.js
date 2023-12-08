import React, { useState } from 'react';
import styled from 'styled-components';
import { Table, Button, Checkbox, Dialog, TextInput } from 'components/custom';
import { initialAction } from 'utils/config/enums';
import { CardTitle } from '../ProductAction';
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi';
import { CommaPrice } from 'utils/CellRenders';

// const

const Variants = ({ setValue, data }) => {
   const [select, setSelect] = useState(initialAction);

   const rowAction = ( name, condition, rowIndex) =>{
      if(name === "isDefault" && condition){
         const newOne = data.map((item,index) => index === rowIndex ? { ...item, [name]:condition } : { ...item, [name]:false })
         setValue('variants', newOne)
         return
      }

      // console.log(name)
      // console.log(condition, "-condition")

      const newOne = data.map((item,index) => index === rowIndex ? { ...item, [name]:condition } : item)
      setValue('variants', newOne)
   }

   return (
      <StyledVariants>
         <div className="variant_header">
            <CardTitle className="title"> {data.length > 0 ? `  ${data.length} /` : ``} Бүтээгдэхүүний төрөл </CardTitle>
            <Button onClick={() => setSelect({ isOpen: true })} variant="secondary" sizes="sm">
               Засварлах
            </Button>
         </div>
         <Table
            hideHead
            hidePagination
            data={data?.map((el) => ({
               ...el,
               vname: Object.keys(el.options)
                  ?.map((item) => el.options[item])
                  .join(' | '),
            }))}
            columns={columnDef}
         />
         <Dialog
            title={`${data.length > 0 ? `  ${data.length} /` : ``} Бүтээгдэхүүний төрөл`}
            width={900}
            open={select.isOpen}
            onCancel={(e) => setSelect({ isOpen: e })}
         >
            <StyledContent className="variant_parent">
               <Table
                  hideHead
                  hidePagination
                  data={data?.map((el) => ({
                     ...el,
                     rowAction:rowAction,
                     vname: Object.keys(el.options)
                        ?.map((item) => el.options[item])
                        .join(' | '),
                  }))}
                  columns={columnDef}
               />
               <div className="button_par">
                  <Button> Хадгалах</Button>
               </div>
            </StyledContent>
         </Dialog>
      </StyledVariants>
   );
};

export default Variants;

const StyledContent = styled.div`
   .button_par{
      padding:18px 0px;
      display:flex;
      justify-content:flex-end;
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
               <Checkbox checked={getValue()} onChange={()=> row.original?.rowAction ? row.original?.rowAction('isDefault', true, row.index ) : null} />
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
      enableSorting: false,
      cell: ({ row, getValue }) => {
         if(row.original?.rowAction){
            // {CommaPrice(getValue())} 
            return(
               <StyledPrice><TextInput name="price" sizes="sm" onlyInp value={getValue()} onChange={(name, value)=> row.original?.rowAction(name, value, row.index ) } /> </StyledPrice>
            )
         }
         return <StyledPrice>{CommaPrice(getValue())}</StyledPrice>;
      },
   },
   // {
   //    header: 'Төлөв',
   //    accessorKey: 'status',
   //    enableSorting:false,
   // },
   {
      header: 'Харагдац',
      accessorKey: 'isPublished',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         // if(row.original?.rowAction){
         //    return(
         //       <StyledStatus>{getValue() === 'publish' ? <PiEyeLight /> : <PiEyeSlashLight />}</StyledStatus>
         //    )
         // }
         function clickAction (condition){
            if(!row.original?.rowAction) return

            row.original?.rowAction('isPublished', condition, row.index)
            // getValue()
         }

         return <StyledStatus isAction={row.original?.rowAction}>{getValue() ? <PiEyeLight onClick={()=>clickAction(false)} /> : <PiEyeSlashLight onClick={()=>clickAction(true)} />}</StyledStatus>;
      },
   },
];

const StyledPrice = styled.div`
   display: flex;
   justify-content: flex-end;
   // svg {
   //    color: ${(props) => props.theme.lightTextColor};
   //    font-size: 18px;
   // }
`;

const StyledStatus = styled.div`
   display: flex;
   justify-content: center;
   svg {
      color: ${(props) => props.isAction ? props.theme.mainColor : props.theme.lightTextColor};
      font-size: 19px;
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
