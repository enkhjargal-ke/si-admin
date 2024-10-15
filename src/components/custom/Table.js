import React, { useState, useEffect, useMemo } from 'react'
import {
   useReactTable,
   getCoreRowModel,
   getFilteredRowModel,
   getPaginationRowModel,
   getSortedRowModel,
   //  ColumnDef,
   flexRender,
} from '@tanstack/react-table'
import styled from 'styled-components'
import Loading from './Loading'
// import Popover, { PopoverContent } from './Popover3'
// import { useVirtualizer } from '@tanstack/react-virtual'
import { RightArrow, ToTopArrow, Empty } from './assets/svgs'
import { Select, TextInput, Popover, Button } from 'components/custom'
import { IoSearchOutline } from 'react-icons/io5'
import { SlPencil } from 'react-icons/sl'
import { MdKeyboardArrowDown } from 'react-icons/md'
import { GoTrash } from 'react-icons/go'
import { TooltipComponent } from 'components/custom'
import PermissionWrapper from 'components/PermissionWrapper'

// interface ReactTableProps<TData, TValue> {
//    data: TData[]
//    columns: ColumnDef<TData, TValue>[]
//    loading?: boolean
//    action?: (type: TActionTypes, data: TData) => void
// }

const defaultsize = 10

const TableComponent = ({ columns = [], data = [], loading, action, headAction, additionalBtn, hideTh, isScroll, ...props }) => {
   const defaultData = useMemo(() => [], [])
   const [globalFilter, setGlobalFilter] = useState('')

   // const [columnVisibility, setColumnVisibility] = useState()

   const pagState = useMemo(() => {
      return props.pagination
   }, [props.pagination?.pageIndex, props.pagination?.pageSize])

   // const sorting = useMemo(() => {
   //    return props.sort;
   // }, [props.sort?.id, props.sort?.desc]);

   // const column = columnHelper.data('key', {
   //    sortingFn: 'myCustomSorting',
   // })

   // console.log(props.sort," -----------srot")
   // function updater(updater){
   //    console.log(updater," --updater")
   // }

   function tableType(serverAction) {
      if (serverAction) {
         return {
            // pageCount: props.pagination?.total ?? -1,
            manualPagination: !!props.manualPagination,
            pageCount: Math.ceil(props.pagination?.total / props.pagination?.pageSize) ?? -1,
            state: { pagination: pagState, sorting: props.sort, rowSelection: props?.rowSelection ?? {} },
            onPaginationChange: props.setPagination,
            manualSorting: !!props.manualSorting,
            // enableMultiSort:true,
            // enableMultiSort:true,
            // resetSorting:true,
            // setSorting:updater,
            onSortingChange: props.setSort,
         }
      }
      return {
         state: { globalFilter, rowSelection: props?.rowSelection ?? {} },
         getPaginationRowModel: getPaginationRowModel(),
         getSortedRowModel: getSortedRowModel(),
         onGlobalFilterChange: setGlobalFilter,
      }
   }

   const column = {
      col: columns,
      colwithaction: [
         ...columns,
         {
            // action - gesen key iig oorchilj bolohgui
            accessorKey: 'action',
            enableSorting: false,
            action: !!isScroll,
            header: '',
            size: additionalBtn && !props.hideAction ? 140 : 70,
            rawStyle: 'padding:5px 0px !important;',
            // maxSize: 130,
            cell: ({ row }) => (
               <Actionstyle className="table_actions">
                  {additionalBtn?.({ data: row.original })}
                  {!props.hideAction && (
                     <>
                        {props.hideActionType !== 'edit' && (
                           <div onClick={() => action?.(true, 'edit', row.original)} className="action">
                              <SlPencil />
                           </div>
                        )}

                        {props.hideActionType !== 'delete' && (
                           <div onClick={() => action?.(true, 'delete', row.original)} className="action delete">
                              <GoTrash />
                           </div>
                        )}
                     </>
                  )}
               </Actionstyle>
            ),
         },
      ],
   }

   const table = useReactTable({
      data: data ?? defaultData,
      // columnResizeMode: 'onChange',
      columns: column[!action && !additionalBtn ? `col` : `colwithaction`],
      getCoreRowModel: getCoreRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      enableRowSelection: true,
      onRowSelectionChange: props?.setRowSelection,
      initialState: {
         columnVisibility: { ...columns.filter((item) => item.defaultHide).reduce((a, v) => ({ ...a, [v.accessorKey]: false }), {}) },
         pagination: { pageSize: props.hidePagination ? 1000 : defaultsize },
         rowSelection: props?.rowSelection ?? {},
      },
      ...tableType(!!props.manualPagination),
   })

   const [isInitial, setIsInitial] = useState(false)

   useEffect(() => {
      if (props.columnCacheKey) {
         const cachedItem = localStorage.getItem(props.columnCacheKey)
         if (cachedItem !== null) {
            table
               ?.getAllLeafColumns()
               .filter((item) => item.id !== 'action')
               .forEach((column) => {
                  if (JSON.parse(cachedItem)?.includes(column.id)) {
                     column.toggleVisibility(true)
                     return
                  }
                  column.toggleVisibility(false)
               })
         }
      }
      setIsInitial(true)
   }, [])

   useEffect(() => {
      if (!isInitial) return
      const tableCols = table.getVisibleLeafColumns()?.filter((item) => item.id !== 'action')
      localStorage.setItem(props.columnCacheKey, JSON.stringify(tableCols.map((item) => item.id)))
   }, [table.getVisibleLeafColumns(), isInitial])

   return (
      <Container hidehead={props.hideHead?.toString()} isscroll={isScroll ? isScroll?.toString() : ``} editable={props.editable} hideth={hideTh ? hideTh?.toString() : ``}>
         <div className={`table_container ${props.asTable ? `asTable` : ``}`}>
            {!props.hideHead && (
               <div className={`header_parent ${props.headerReverse ? `header_parent_reverse` : ``}`}>
                  {!props.hideSearch ? (
                     <>
                        {props.additionalRight}
                        <DebouncedInput
                           value={props.setSearch ? props.searchValue : globalFilter ?? ''}
                           onChange={(value) => (props.setSearch ? props.setSearch?.(String(value)) : setGlobalFilter(String(value)))}
                           placeholder={props.searchPlaceHolder ?? 'Бүх талбараар хайх...'}
                        />
                     </>
                  ) : (
                     props.additionalRight ?? <div />
                  )}
                  <div className="right">
                     {headAction}
                     {!props.isHideColumnAction && (
                        <Popover
                           content={
                              <PopoverContentStyle>
                                 {table
                                    .getAllLeafColumns()
                                    .filter((item) => item.id !== 'action')
                                    .map((column) => {
                                       return (
                                          <div key={column?.id} className={`check_items ${column.getCanHide() ? `` : `disabled`}`}>
                                             <label className="label_item">
                                                <input
                                                   disabled={!column.getCanHide()}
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
                           }
                        >
                           <Button sizes="sm" fullradius variant="default" className="select_btn">
                              {table.getVisibleLeafColumns()?.filter((item) => item.id !== 'action').length} <MdKeyboardArrowDown />
                           </Button>
                        </Popover>
                     )}
                  </div>
                  {/* {table.getAllLeafColumns().map((column) => {
               return (
                  <div key={column?.id} className="check_items">
                     {column?.columnDef?.header}
                  </div>
               )
            })} */}
               </div>
            )}
            {loading && <Loading load inside />}
            <PermissionWrapper forceSkip={!props.protectedKey || loading} size="lg" accessKey={props.protectedKey}>
               {props.asTable ?? (
                  <table
                  // {...{
                  //    style: {
                  //       width: table.getCenterTotalSize(),
                  //    },
                  // }}
                  >
                     {/* <colgroup>
                        <col style="width: 20px;" />
                        <col style="width: 30px;" />
                        <col style="width: 20px;" />
                        <col style="width: 20px;" />
                        <col style="width: 20px;" />
                     </colgroup> */}

                     {hideTh ? null : (
                        <thead>
                           {table.getHeaderGroups().map((headerGroup) => (
                              <tr key={headerGroup.id}>
                                 {headerGroup.headers.map((header) => {
                                    return (
                                       <th
                                          key={header.id}
                                          colSpan={header.colSpan}
                                          style={{
                                             // width: header.column.columnDef.size,
                                             // maxWidth: header.column.columnDef.size,
                                             // minWidth: header.column.columnDef.size,
                                             width: `${header.column.getSize()}px`,
                                             maxWidth: `${header.column.getSize()}px`,
                                             position: isScroll && header.column.columnDef.accessorKey === 'action' ? `sticky` : `visible`,
                                             right: isScroll && header.column.columnDef.accessorKey === 'action' ? `0` : ``,
                                          }}
                                          {...{
                                             className: header.column.getCanSort() ? `${header.column.getIsSorted() ? `sorted_head` : ``}` : 'normal_th',
                                             onClick: header.column.getToggleSortingHandler(),
                                          }}
                                       >
                                          {header.isPlaceholder ? null : (
                                             <TooltipComponent sideOffset={4} content={header.column.columnDef.header}>
                                                <div className={`${header.column.columnDef.accessorKey === 'action' ? `` : `one_line_row`} thead_item`}>
                                                   {flexRender(header.column.columnDef.header, header.getContext())}
                                                   <div className="sort_svg">
                                                      {/* {header.column.getCanSort() && !header.column.getIsSorted() && <TwoSideArrow />} */}
                                                      {{
                                                         asc: <ToTopArrow />,
                                                         desc: <ToTopArrow className="desc_icon" />,
                                                      }[header.column.getIsSorted()] ?? null}
                                                   </div>
                                                </div>
                                             </TooltipComponent>
                                          )}
                                          {/* {header.column.getCanResize() && (
                                 <div
                                    onMouseDown={header.getResizeHandler()}
                                    onTouchStart={header.getResizeHandler()}
                                    className={`resizer ${header.column.getIsResizing() ? 'isResizing' : ''}`}
                                 ></div>
                              )} */}
                                       </th>
                                    )
                                 })}
                              </tr>
                           ))}
                        </thead>
                     )}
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
                           table.getRowModel().rows.map((row) => {
                              return (
                                 <tr
                                    key={row.id}
                                    className={props.editable ? `` : `td_rows ${row.original?.isCollapsed ? 'collapsed' : ''}`}
                                    // onClick={() => {
                                    //    props?.rowClick?.(row.original);
                                    // }}
                                    // onDoubleClick={() => action?.(true, 'edit', row.original)}
                                 >
                                    {row.getVisibleCells().map((cell) => {
                                       return (
                                          <TableData
                                             key={cell.id}
                                             onClick={() => {
                                                const accKey = cell.column.columnDef.accessorKey
                                                if (accKey !== 'action' && !cell?.column?.columnDef?.asAction) {
                                                   action?.(true, 'edit', row.original)
                                                }
                                             }}
                                             {...{
                                                className: cell.column.id === 'action' ? `` : 'one_line_row',
                                                key: cell.id,
                                                // style={{
                                                //    width: `${cell.column.getSize()}px`,
                                                // }}
                                                // actionSector: cell.column.id === 'action' ?? undefined,
                                                rawStyle: cell?.column?.columnDef?.rawStyle ?? '',
                                                action: cell.column.id === 'action' && !!isScroll ? 'true' : 'false',
                                                style: {
                                                   width: `${cell.column.getSize()}px`,
                                                   maxWidth: `${cell.column.getSize()}px`,
                                                   // position: cell.column.id === "action" ? `sticky` : `visible`,
                                                   // right: cell.column.id === "action" ? `0` : ``,
                                                },
                                             }}
                                          >
                                             {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                          </TableData>
                                       )
                                    })}
                                 </tr>
                              )
                           })
                        )}
                     </tbody>
                  </table>
               )}
            </PermissionWrapper>
         </div>

         {!props.hidePagination && (
            <div className="footer_parent">
               <div className="left_sector">
                  <Select
                     value={table.getState().pagination?.pageSize?.toString()}
                     options={[defaultsize, 16, 20, 30, 40, 50].map((el) => ({
                        value: el.toString(),
                        children: el.toString(),
                     }))}
                     sizes="sm"
                     onChange={(value) => table.setPageSize(Number(value))}
                  />
                  {props.pagination?.total > 0 && (
                     <div className="total_info">
                        <span className="field">Нийт:</span>
                        {props.pagination?.total}
                     </div>
                  )}
               </div>

               <div className="right_sector">
                  {/* <div className="page_info">
                        <div className="page_text">Нийт хуудас:</div>
                        <strong>
                           {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}
                           {table.getPageCount()}
                        </strong>
                     </div> */}
                  <div className="buttons">
                     <button className="button_items to_left" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                        <RightArrow />
                     </button>
                     <div className="page_counts">
                        {Array.from({ length: table.getPageCount() > 5 ? 5 : table.getPageCount() })?.map((_, index) => {
                           return (
                              <div key={index} onClick={() => table.setPageIndex(index)} className={`item ${index === table.getState().pagination?.pageIndex ? `active_item` : ``}`}>
                                 {index + 1}
                              </div>
                           )
                        })}

                        {table.getPageCount() > 6 && (
                           <Select
                              value={table.getState().pagination?.pageIndex > 6 ? table.getState().pagination?.pageIndex?.toString() : undefined}
                              height="25px"
                              hideIcon
                              width="30px"
                              placeholder="..."
                              onChange={(value) => table.setPageIndex(Number(value))}
                              options={Array.from({ length: table.getPageCount() - 6 })?.map((_, index) => ({ value: (index + 5).toString(), label: (index + 6).toString() }))}
                           />
                        )}

                        {table.getPageCount() > 5 && (
                           <div
                              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                              className={`item ${table.getPageCount() - 1 === table.getState().pagination?.pageIndex ? `active_item` : ``}`}
                           >
                              {table.getPageCount()}
                           </div>
                        )}
                     </div>
                     <button className="button_items to_right" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                        <RightArrow />
                     </button>
                  </div>
               </div>
            </div>
         )}
      </Container>
   )
}

export default TableComponent

// const StyledColContent = styled.div``;

const TableData = styled.td`
   width: ${(props) => `${props.width}px` ?? `100%`};
   max-width: ${(props) => `${props.width}px` ?? `100%`};
   ${(props) => (props.action === 'true' ? `position:sticky; right:0; background-color:${props.theme.boxBackground}; ` : ``)}
   ${(props) => props.rawStyle}
`

const PopoverContentStyle = styled.div`
   padding: 15px 0px;
   .check_items {
      padding: 7px 0px;
      .label_item {
         cursor: pointer;
         display: flex;
         align-items: center;
         gap: 8px;
         color: ${(props) => props.theme.lightTextColor};
         font-weight: 500;
         padding: 0px 20px;
         padding-right: 50px;
         // user-select: none;
      }
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
         color: ${(props) => props.theme.textColor};
      }
   }
   .disabled {
      opacity: 0.7;
      &:hover {
         color: ${(props) => props.theme.lightTextColor};
      }
   }
`

const tdPadding = '14px'

const Container = styled.div`
   // padding-bottom: 20px;
   .footer_parent {
      padding: 10px 0px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .left_sector {
         display: flex;
         align-items: center;
         gap: 20px;
         .total_info {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: ${(props) => props.theme.fs3};
            // font-weight:500;
         }
      }
      .right_sector {
         display: flex;
         align-items: center;
         gap: 30px;
         .buttons {
            display: flex;
            gap: 10px;
            .page_counts {
               display: flex;
               align-items: center;
               gap: 10px;
               .item {
                  cursor: pointer;
                  min-width: 23px;
                  height: 23px;
                  margin: 0;
                  line-height: 23px;
                  border: 1px solid transparent;
                  border-radius: ${(props) => props.theme.halfBorderRadius};
                  font-weight: ${(props) => props.theme.fontSemiBold};
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  &:hover {
                     background-color: ${(props) => props.theme.bgHover};
                  }
               }
               .active_item {
                  color: ${(props) => props.theme.mainColor};
                  background-color: ${(props) => props.theme.boxBackground};
                  border: 1px solid ${(props) => props.theme.mainColor};
               }
            }
            .button_items {
               display: flex;
               align-items: center;
               justify-content: center;
               background-color: ${(props) => props.theme.boxBackground};
               // border: 1px solid ${(props) => props.theme.sectionBorderColor};
               border-radius: 5px;
               height: 2rem;
               cursor: pointer;
               padding: 1px 5px;
               height: 25px;
               svg {
                  fill: ${(props) => props.theme.textColor};
                  width: 12px;
                  height: 12px;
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
         }
      }
   }

   .table_container {
      position: relative;
      width: 100%;
      background-color: ${(props) => props.theme.boxBackground};
      border-radius: ${(props) => props.theme.halfBorderRadius};
      ${(props) => (props.hidehead ? `` : `box-shadow: ${props.theme.sectionBorderColor} 0px 2px 4px;`)}
      ${({ isscroll }) => (isscroll ? `overflow-x:auto;` : ``)}
      .right {
         display: flex;
         align-items: center;
         gap: 14px;
      }
      .header_parent {
         border-radius: ${(props) => props.theme.halfBorderRadius};
         background-color: ${(props) => props.theme.boxBackground};
         display: flex;
         justify-content: space-between;
         align-items: center;
         padding: 0px 24px;
         min-height: 70px;
         position: sticky;
         left: 0;
         top: 0;
         z-index: 1;
      }
      .header_parent_reverse {
         flex-direction: row-reverse;
         // justify-content: space-between;
         // display: grid;
         // grid-template-columns: 1fr auto;
         // grid-auto-flow: dense;
      }
      table {
         // user-select: none;
         border-collapse: collapse;
         // table-layout:auto;
         table-layout: fixed;
         width: 100%;
         .one_line_row {
            text-overflow: ellipsis;
            white-space: nowrap;
            overflow: hidden;
            max-width: 100%;
         }
         thead {
            position: sticky;
            top: ${({ hidehead }) => (hidehead ? `0` : `59px`)};
            background-color: ${(props) => props.theme.boxBackground};
            z-index: 1;
            th {
               font-weight: ${(props) => props.theme.fontSemiBold};
               text-align: left;
               // height: 24px;
               // line-height: 1.4rem;
               background-color: ${(props) => props.theme.bgHover};
               color: ${(props) => props.theme.textColor};
               border-top: 1px solid ${(props) => props.theme.borderColor};
               border-bottom: 1px solid ${(props) => props.theme.borderColor};
               .thead_item {
                  padding: 10px ${tdPadding};
                  cursor: pointer;
                  user-select: none;
                  position: relative;
                  .desc_icon {
                     transition: all 0.3s ease;
                     rotate: 180deg;
                  }
                  &:hover {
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
               &:first-child {
                  .thead_item {
                     padding: 10px 24px;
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
               padding: 28px 0px;
               .text_empty {
                  color: ${(props) => props.theme.sectionBorderColor};
                  font-size: ${(props) => props.theme.fs3};
               }
            }
            .td_rows {
               * {
                  transition: max-height 0.3s, line-height 0.3s, padding 0.3s;
                  max-height: 200px;
                  line-height: 100%;
               }
               cursor: pointer;
               ${(props) => (props.hideth ? `border-right: 1px solid ${props.theme.sectionBorderColor};` : ``)}
               ${(props) => (props.hideth ? `border-left: 1px solid ${props.theme.sectionBorderColor};` : ``)}
               &:hover {
                  background-color: ${(props) => props.theme.bgHover};
               }
               &:first-child {
                  td {
                     ${(props) => (props.hideth ? `border-top: 1px solid ${props.theme.sectionBorderColor};` : ``)}
                  }
               }
               &:hover {
                  .table_actions {
                     opacity: 1 !important;
                  }
               }
            }
            .collapsed {
               * {
                  padding: 0 !important;
                  line-height: 0;
                  max-height: 0;
               }
            }
            td {
               padding: ${tdPadding};
               border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
               color: ${(props) => props.theme.textColor};
               &:first-child {
                  padding: ${tdPadding} 24px;
               }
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
   .asTable {
      background-color: inheret;
   }
`

// A debounced input react component
export function DebouncedInput({ value: initialValue, onChange, debounce = 700, ...props }) {
   const [value, setValue] = useState('')

   useEffect(() => {
      setValue(initialValue)
   }, [initialValue])

   useEffect(() => {
      const timeout = setTimeout(() => {
         onChange(value)
      }, debounce)

      return () => clearTimeout(timeout)
   }, [debounce, value])

   return (
      <StyledDebounceInput
         onlyInp={props.onlyInp ?? true}
         addonBefore={<IoSearchOutline />}
         width={props.width ?? `250px`}
         sizes={props.sizes ?? 'sm'}
         radiusfull
         {...props}
         value={value}
         onChange={(_, value) => setValue(value)}
      />
   )
}

const StyledDebounceInput = styled(TextInput)`
   width:max-content;
`

const Actionstyle = styled.div`
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 8px;
   opacity: 0;
   .action {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid ${(props) => props.theme.borderColor};
      background-color: ${(props) => props.theme.boxBackground};
      cursor: pointer;
      display: grid;
      place-items: center;
      svg {
         transition: all 0.2s ease;
         // color: ${(props) => props.theme.lightTextColor};
         color: ${(props) => props.theme.mainColor};
         font-size: 16px;
      }
      &:hover {
         background-color: ${(props) => props.theme.mainColor};
         svg {
            transform: scale(1.1);
            color: #fff;
         }
      }
   }
   .delete{
      &:hover {
         background-color: ${(props) => props.theme.dangerColor};
      }
   }
`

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
