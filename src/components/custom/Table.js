import React, { useState, useEffect } from 'react';
import {
   useReactTable,
   getCoreRowModel,
   getFilteredRowModel,
   getPaginationRowModel,
   getSortedRowModel,
   //  ColumnDef,
   flexRender,
} from '@tanstack/react-table';
import styled from 'styled-components';
import Loading from './Loading';
// import Popover, { PopoverContent } from './Popover3'
import { RightArrow, ToTopArrow, Empty } from './assets/svgs';
import { Select, TextInput } from 'components/custom';
import { MdEdit, MdDelete } from 'react-icons/md';
import { IoSearchOutline } from 'react-icons/io5';

// interface ReactTableProps<TData, TValue> {
//    data: TData[]
//    columns: ColumnDef<TData, TValue>[]
//    loading?: boolean
//    action?: (type: TActionTypes, data: TData) => void
// }

const TableComponent = ({ columns, data = [], loading, action, headAction, additionalBtn }) => {
   const [globalFilter, setGlobalFilter] = useState('');

   const table = useReactTable({
      data,
      // columnResizeMode: 'onChange',
      columns: [
         ...columns,
         {
            accessorKey: 'action',
            enableSorting: false,
            header: '',
            size: 70,
            maxSize: 100,
            cell: ({ row }) => (
               <Actionstyle>
                  {additionalBtn?.({ data: row.original})}
                  <div onClick={() => action?.(true, 'edit', row.original)} className="action">
                     <MdEdit />
                  </div>
                  <div onClick={() => action?.(true, 'delete', row.original)} className="action">
                     <MdDelete />
                  </div>
               </Actionstyle>
            ),
         },
      ],
      //   filterFns: {
      //      fuzzy: fuzzyFilter,
      //   },
      state: { globalFilter },
      //   globalFilterFn: fuzzyFilter,
      onGlobalFilterChange: setGlobalFilter,
      getCoreRowModel: getCoreRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
   });

   // console.log(import.meta.env.VITE_AUTH_REGION)
   // console.log(table.getVisibleLeafColumns())
   // console.log(table.getFilteredRowModel().rows.length)

   // console.log(table.resetPageIndex())

   return (
      <Container>
         <div className="table_container">
            <div className="header_parent">
               <DebouncedInput
                  value={globalFilter ?? ''}
                  onChange={(value) => setGlobalFilter(String(value))}
                  placeholder="Бүх талбараар хайх..."
               />
               <div className="right">{headAction}</div>
               {/* {table.getAllLeafColumns().map((column) => {
               return (
                  <div key={column?.id} className="check_items">
                     {column?.columnDef?.header}
                  </div>
               )
            })} */}

               {/* <Popover
               trigger={
                  <Button sizes="sm" className="select_btn">
                     {table.getVisibleLeafColumns()?.filter((item) => item.id !== 'action').length}-Сонгогдсон <DownArrow />
                  </Button>
               }
            >
               <PopoverContentStyle align="end">
                  {table
                     .getAllLeafColumns()
                     .filter((item) => item.id !== 'action')
                     .map((column) => {
                        return (
                           <div key={column?.id} className="check_items">
                              <label className="label_item">
                                 <input
                                    {...{
                                       type: 'checkbox',
                                       checked: column.getIsVisible(),
                                       onChange: column.getToggleVisibilityHandler(),
                                    }}
                                 />
                                 {column?.columnDef?.header?.toString()}
                              </label>
                           </div>
                        )
                     })}
               </PopoverContentStyle>
            </Popover> */}
            </div>
            {loading && <Loading load inside />}

            <table
            // {...{
            //    style: {
            //       width: table.getCenterTotalSize(),
            //    },
            // }}
            >
               <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                     <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => {
                           return (
                              <th
                                 key={header.id}
                                 colSpan={header.colSpan}
                                 style={{ width: header.column.columnDef.size, maxWidth: header.column.columnDef.size }}
                                 {...{
                                    className: header.column.getCanSort()
                                       ? `${header.column.getIsSorted() ? `sorted_head` : ``}`
                                       : 'normal_th',
                                    onClick: header.column.getToggleSortingHandler(),
                                 }}
                              >
                                 {header.isPlaceholder ? null : (
                                    <>
                                       <div className="one_line thead_item">
                                          {flexRender(header.column.columnDef.header, header.getContext())}
                                          <div className="sort_svg">
                                             {/* {header.column.getCanSort() && !header.column.getIsSorted() && <TwoSideArrow />} */}
                                             {{
                                                asc: <ToTopArrow />,
                                                desc: <ToTopArrow className="desc_icon" />,
                                             }[header.column.getIsSorted()] ?? null}
                                          </div>
                                       </div>
                                    </>
                                 )}
                                 {/* {header.column.getCanResize() && (
                                 <div
                                    onMouseDown={header.getResizeHandler()}
                                    onTouchStart={header.getResizeHandler()}
                                    className={`resizer ${header.column.getIsResizing() ? 'isResizing' : ''}`}
                                 ></div>
                              )} */}
                              </th>
                           );
                        })}
                     </tr>
                  ))}
               </thead>
               <tbody>
                  {data?.length <= 0 || table.getFilteredRowModel().rows?.length <= 0 ? (
                     <tr>
                        <td colSpan={table.getVisibleLeafColumns()?.length}>
                           <div className="empty_table">
                              <Empty />
                              <div className="text_empty">Мэдээлэл байхгүй байна</div>
                           </div>
                        </td>
                     </tr>
                  ) : (
                     table.getRowModel().rows.map((row) => (
                        <tr key={row.id} className="td_rows" onDoubleClick={() => action?.(true, 'edit', row.original)}>
                           {row.getVisibleCells().map((cell) => (
                              <td
                                 key={cell.id}
                                 {...{
                                    className: 'one_line',
                                    key: cell.id,
                                    style: {
                                       width: cell.column.getSize(),
                                       maxWidth: cell.column.getSize(),
                                    },
                                 }}
                              >
                                 {flexRender(cell.column.columnDef.cell, cell.getContext())}
                              </td>
                           ))}
                        </tr>
                     ))
                  )}
               </tbody>
            </table>
         </div>

         <div className="footer_parent">
            <Select
               value={table.getState().pagination?.pageSize?.toString()}
               options={[10, 20, 30, 40, 50].map((el) => ({ value: el.toString(), children: el.toString() }))}
               onChange={(value) => table.setPageSize(Number(value))}
            />

            <div className="right_sector">
               {/* <div className="page_info">
                  <div className="page_text">Хуудас:</div>
                  <strong>
                     {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
                  </strong>
               </div> */}
               <div className="buttons">
                  {/* <button
                     className="button_items to_left double"
                     onClick={() => table.setPageIndex(0)}
                     disabled={!table.getCanPreviousPage()}
                  >
                     <DoubleArrow />
                  </button> */}
                  <button className="button_items to_left" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                     <RightArrow />
                  </button>
                  <div className="page_counts">
                     {/* <div className="page_text">Хуудас:</div> */}
                     {/* {table.getState().pagination.pageIndex + 1} / {table.getPageCount()} */}
                        {Array.from({ length:table.getPageCount() })?.map((_, index)=>{
                           return(
                              <div key={index} onClick={()=>table.setPageIndex(index)} className={`item ${index === table.getState().pagination.pageIndex?`active_item`:``}`}>{index + 1}</div>
                           )
                        })}
                  </div>
                  <button className="button_items to_right" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                     <RightArrow />
                  </button>
                  {/* <button
                     className="button_items to_right double"
                     onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                     disabled={!table.getCanNextPage()}
                  >
                     <DoubleArrow />
                  </button> */}
               </div>
            </div>
         </div>
      </Container>
   );
};

export default TableComponent;

// const PopoverContentStyle = styled(PopoverContent)`
//    .check_items {
//       padding: 5px 0px;
//       .label_item {
//          cursor: pointer;
//          display: flex;
//          align-items: center;
//          gap: 7px;
//          color: ${(props) => props.theme.lightTextColor};
//       }
//    }
// `

const tdPadding = '15px';

const Container = styled.div`
   margin-bottom: 30px;
   .footer_parent {
      padding: 10px 0px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .right_sector {
         display: flex;
         align-items: center;
         gap: 30px;
         .buttons {
            display: flex;
            gap: 10px;
            .page_counts{
               display: flex;
               align-items: center;
               gap: 10px;
               .item{
                  cursor:pointer;
                  min-width: 24px;
                  height: 24px;
                  margin: 0;
                  line-height: 22px;
                  border:1px solid transparent;
                  border-radius: ${(props) => props.theme.halfBorderRadius};
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  display:flex;
                  align-items:center;
                  justify-content:center;
                  &:hover{
                     background-color:${(props) => props.theme.bgHover};
                  }
               }
               .active_item{
                  color: ${(props) => props.theme.mainColor};
                  background-color:${(props) => props.theme.boxBackground};
                  border:1px solid ${(props) => props.theme.mainColor};
               }
            }
            .button_items {
               display: flex;
               align-items: center;
               justify-content: center;
               // background-color: ${(props) => props.theme.boxBackground};
               // border: 1px solid ${(props) => props.theme.sectionBorderColor};
               border-radius: 5px;
               height: 2rem;
               cursor: pointer;
               padding: 1px 5px;
               height: 24px;
               svg {
                  fill: ${(props) => props.theme.textColor};
                  width: 13px;
                  height: 13px;
               }
               &:disabled {
                  opacity: 0.4;
                  cursor: unset;
               }
            }
            .to_left {
               svg {
                  rotate: 180deg;
               }
            }
            .double {
               svg {
                  width: 24px;
                  height: 24px;
               }
            }
         }
      }
   }
   
   .table_container {
      position: relative;
      width: 100%;
      background-color: ${(props) => props.theme.boxBackground};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      box-shadow: ${(props) => props.theme.sectionBorderColor} 0px 2px 4px;
      .header_parent {
         border-radius: ${(props) => props.theme.halfBorderRadius};
         background-color: ${(props) => props.theme.boxBackground};
         display: flex;
         justify-content: space-between;
         align-items: center;
         padding: 0px 24px;
         min-height:60px;
         position:sticky;
         top:0;
         .right{

         }
      }
      table {
         user-select: none;
         border-collapse: collapse;
         table-layout:auto
         max-width: 100%;
         min-width: 100%;
         thead {
            position:sticky;
            top:59px;
            th {
               font-weight: ${(props) => props.theme.fontSemiBold};
               text-align: left;
               // height: 24px;
               // line-height: 1.4rem;
               background-color:${(props) => props.theme.bgHover};
               color: ${(props) => props.theme.textColor};
               border-top: 1px solid ${(props) => props.theme.borderColor};
               border-bottom: 1px solid ${(props) => props.theme.borderColor};
               .thead_item {
                  padding: ${tdPadding};
                  cursor: pointer;
                  user-select: none;
                  position: relative;
                  .desc_icon {
                     transition:all 0.3s ease;
                     rotate: 180deg;
                  }
                  &:hover{
                     background-color: ${(props) => props.theme.lightMainColor};
                  }
                  .sort_svg {
                     position: absolute;
                     display: flex;
                     align-items: center;
                     justify-content: center;
                     right: 3px;
                     top: 50%;
                     transform: translate(0%, -50%);
                     color: ${(props) => props.theme.mainColor};
                  }
               }
            }
            .sorted_head {
               background-color: ${(props) => props.theme.lightMainColor};
            }
         }
         tbody {
            .empty_table {
               display: flex;
               flex-direction: column;
               align-items: center;
               gap: 15px;
               margin-block: 32px;
               padding: 32px 0px;
               .text_empty {
                  color: ${(props) => props.theme.lightTextColor};
               }
            }
            .td_rows {
               cursor: pointer;
               &:hover {
                  background-color: ${(props) => props.theme.bgHover};
               }
            }
            td {
               padding: ${tdPadding};
               border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
               color: ${(props) => props.theme.textColor};
            }
         }
      }
      .resizer {
         position: absolute;
         right: 0;
         top: 0;
         height: 100%;
         width: 5px;
         background: rgba(0, 0, 0, 0.5);
         cursor: col-resize;
         user-select: none;
         touch-action: none;
      }

      @media (hover: hover) {
         .resizer {
            opacity: 0;
         }
         *:hover > .resizer {
            opacity: 1;
         }
      }

      .isResizing {
         background: blue;
         opacity: 1;
      }
   }
`;

// A debounced input react component
function DebouncedInput({ value: initialValue, onChange, debounce = 500, ...props }) {
   const [value, setValue] = useState(initialValue);

   useEffect(() => {
      setValue(initialValue);
   }, [initialValue]);

   useEffect(() => {
      const timeout = setTimeout(() => {
         onChange(value);
      }, debounce);

      return () => clearTimeout(timeout);
   }, [debounce, onChange, value]);

   return (
      <TextInput
         addonBefore={<IoSearchOutline />}
         width={`250px`}
         sizes="sm"
         radiusFull
         onlyInp
         {...props}
         value={value}
         onChange={(_, value) => setValue(value)}
      />
   );
}

const Actionstyle = styled.div`
   display: flex;
   width: 100%;
   align-items: center;
   justify-content: center;
   gap: 8px;
   .action {
      cursor: pointer;
      svg {
         transition: all 0.2s ease;
         color: ${(props) => props.theme.lightTextColor};
         font-size: 16px;
      }
      &:hover {
         svg {
            transform: scale(1.4);
            color: ${(props) => props.theme.mainColor};
         }
      }
   }
`;

// export const columns = [
//    {
//       header: 'Garchig',
//       // cell: (row) => row.getValue(),
//       accessorKey: 'title',
//    },
//    {
//       id: 'thumbnailUrl',
//       accessorKey: 'thumbnailUrl',
//       enableSorting: false,
//       header: 'thumbnailUrl',
//       cell: ({ row }) => {
//          return (
//             <div>
//                {' '}
//                <img width={20} src={row?.original?.thumbnailUrl} alt="image" />{' '}
//             </div>
//          );
//       },
//    },
//    {
//       header: 'url image',
//       // cell: (row) => row.getValue(),
//       accessorKey: 'url',
//    },
//    {
//       header: 'albumId',
//       // cell: (row) => row.getValue(),
//       accessorKey: 'albumId',
//    },
//    // {
//    //   header: '',
//    //   accessorKey: 'action',
//    //   enableHiding: false,
//    //   // cell: (row) => row.getValue(),
//    //   // cell: ({ row }) => {
//    //   //   console.log(row.original, "------------->")
//    //   //   return(
//    //   //     <ActionComponent />
//    //   //   )
//    //   // }
//    // },
// ];
