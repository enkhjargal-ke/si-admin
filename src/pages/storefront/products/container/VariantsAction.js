import React, { useState } from 'react'
import styled from 'styled-components'
import { Table, Checkbox, TextInput, Switch, Button, TooltipComponent, Dialog } from 'components/custom'
// import { initialAction } from 'utils/config/enums';
import MediaInp from 'pages/storefront/content/components/MediaInp'
import { CardTitle } from '../ProductAction'
import { PiEyeLight, PiEyeSlashLight } from 'react-icons/pi'
import { CommaToPrice } from 'utils/CellRenders'
import { SlPencil } from 'react-icons/sl'
import ImagesAction from './ImagesAction'
import ContentImage from 'components/ImageContent'

export default function Variants({ setValue, data, skipKeys = [], setIsOpen }) {
   // const [select, setSelect] = useState(initialAction);

   const rowAction = (name, condition, rowIndex) => {
      if (name === 'isDefault' && condition) {
         const newOne = data.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : { ...item, [name]: false }))
         setValue('variants', newOne)
         return
      }

      const newOne = data.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : item))
      setValue('variants', newOne)
   }

   // const rowClick = () => {
   //    setSelect({ isOpen: true });
   // };

   return (
      <StyledVariants>
         <div className="variant_header">
            <CardTitle className="title"> Бүтээгдэхүүний төрөл {data?.length > 0 ? ` / ${data?.length}` : ``} </CardTitle>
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
               columns={columnDef?.filter((item) => !skipKeys.includes(item.accessorKey))}
            />
            {/* <div className="button_par">
                  <Button onClick={() => setSelect((prev) => ({ ...prev, isOpen: false }))}> Дуусгах</Button>
               </div> */}
         </StyledContent>
         <div className="sticky_footer">
            <Button onClick={() => setIsOpen(false)} variant="default">
               Болсон
            </Button>
         </div>
      </StyledVariants>
   )
}

// export default Variants;

const StyledContent = styled.div`
   .button_par {
      padding-top: 25px;
      display: flex;
      justify-content: flex-end;
   }
`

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
   .sticky_footer {
      padding: 20px 25px;
   }
`

const StyledCheck = styled.div`
   display: flex;
   justify-content: center;
`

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
         )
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
      size: 100,
      enableSorting: false,
      cell: ({ row, getValue }) => {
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
         )
      },
   },
   {
      header: 'SKU code',
      accessorKey: 'sku',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return (
            <StyledPrice>
               <TextInput name="sku" sizes="sm" onlyInp value={getValue() ?? ''} onChange={(name, value) => row.original?.rowAction(name, value, row.index)} />{' '}
            </StyledPrice>
         )
      },
   },
   {
      header: 'Үлдэгдэл',
      accessorKey: 'stock',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return (
            <StyledPrice>
               <TextInput type="number" name="stock" sizes="sm" onlyInp value={getValue() ?? ''} onChange={(name, value) => row.original?.rowAction(name, value, row.index)} />{' '}
            </StyledPrice>
         )
      },
   },
   {
      header: 'Can supply',
      accessorKey: 'canSupply',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         function clickAction(condition) {
            if (!row.original?.rowAction) return

            row.original?.rowAction('canSupply', condition, row.index)
         }

         return <Switch checked={getValue()} onChange={clickAction} />
      },
   },
   {
      header: 'Зураг',
      accessorKey: 'images',
      size: 130,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         const [isOpen, setIsOpen] = useState(false)

         return (
            <StyledImages>
               {getValue()
                  ?.slice(0, 2)
                  ?.map((item, index) => {
                     // if (index > 2) return;
                     return (
                        <TooltipComponent padding="0px" borderRadius="50%" side="bottom" sideOffset={10} width="200px" key={index} content={<ContentImage value={item} />}>
                           <div onClick={() => setIsOpen(true)} key={index} className="image_item">
                              <img src={item} alt="img" />
                              <div className="ghost">
                                 <SlPencil />
                              </div>
                           </div>
                        </TooltipComponent>
                     )
                  })}

               {getValue()?.length > 2 && <div onClick={() => setIsOpen(true)} className="addition">+{getValue()?.length - 2}</div>}

               <MediaInp
                  width="100%"
                  size="sm"
                  register={{ name: 'images' }}
                  onChange={(name, data) => {
                     if (!getValue()?.find((item) => item === data?.url)) {
                        row.original?.rowAction(name, [data?.url, ...(getValue() ?? [])], row.index)
                     }
                  }}
                  value={null}
                  secondary
                  aspectRatio="1 / 1"
               />

               <Dialog padding="25px" title={`${row?.original?.vname} зурагнууд`} width={700} open={isOpen} onCancel={(e) => setIsOpen(e)}>
                  <div>
                     <ImagesAction
                        onlyImages
                        state={{ images: getValue() ?? [] }}
                        setValue={(name, data) => {
                           row.original?.rowAction(name, data, row.index)
                        }}
                        onChange={(name, data) => {
                           row.original?.rowAction(name, data, row.index)
                        }}
                     />

                     <Button type="button" onClick={() => setIsOpen(false)}>
                        Болсон
                     </Button>
                  </div>
               </Dialog>
            </StyledImages>
         )
      },
   },
   {
      header: 'Харагдац',
      accessorKey: 'isPublished',
      size: 60,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         function clickAction(condition) {
            if (!row.original?.rowAction) return
            row.original?.rowAction('isPublished', condition, row.index)
         }

         return (
            <StyledStatus is_active={getValue() ? getValue()?.toString() : ``}>
               {getValue() ? <PiEyeLight className="active" onClick={() => clickAction(false)} /> : <PiEyeSlashLight onClick={() => clickAction(true)} />}
            </StyledStatus>
         )
      },
   },
]

const StyledPrice = styled.div`
   display: flex;
   justify-content: flex-end;
   gap: 10px;
   .price {
      font-weight: 300;
      color: ${(props) => props.theme.lightTextColor};
      opacity: 0.8;
   }
`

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
`

const StyledImages = styled.div`
   display: flex;
   align-items: center;
   gap: 5px;
   .addition {
      font-weight: 500;
      font-size: 16px;
      cursor: pointer;
      &:hover {
         color: ${(props) => props.theme.lightTextColor};
      }
   }
   .image_item {
      position: relative;
      width: 32px;
      height: 32px;
      overflow: hidden;
      border-radius: 50%;
      .ghost {
         position: absolute;
         left: 0;
         top: 0;
         width: 100%;
         height: 100%;
         z-index: 2;
         background-color: ${(props) => props.theme.maskBackground};
         color: #fff;
         display: none;
         place-items: center;
         cursor: pointer;
         svg {
            font-size: 18px;
         }
      }
      &:hover {
         .ghost {
            display: grid;
         }
      }
      img {
         height: 100%;
         width: 100%;
         object-fit: cover;
      }
   }
`
