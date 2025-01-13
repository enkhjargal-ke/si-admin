import * as React from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import styled from 'styled-components'
import { TableContainer, TableData, Actionstyle } from './Table'
import Loading from './Loading'
import { ToTopArrow, Empty } from './assets/svgs'
import { SlPencil } from 'react-icons/sl'
import { GoTrash } from 'react-icons/go'

// import { makeData } from './makeData'
// import './index.css'

export default function VirtualTable({ data = [], columns = [], height = 600, loading, action, additionalBtn, ...props }) {
   const [sorting, setSorting] = React.useState([])

   const table = useReactTable({
      data,
      columns: [
         ...columns,
         {
            accessorKey: 'action',
            enableSorting: false,
            // action: !!isScroll,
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
      state: {
         sorting,
      },
      onSortingChange: setSorting,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      // debugTable: true,
   })

   const { rows } = table.getRowModel()

   const parentRef = React.useRef(null)

   const virtualizer = useVirtualizer({
      count: rows.length,
      getScrollElement: () => parentRef.current,
      estimateSize: () => 34,
      overscan: 20,
   })

   return (
      <StyledTableContainer ref={parentRef} height={height}>
         {/* <div className="header_parent">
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
         </div> */}

         {loading && <Loading load inside />}

         <TableContainer hidehead="true">
            <div className="table_container" style={{ height: `${virtualizer.getTotalSize()}px` }}>
               <table>
                  <thead>
                     {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                           {headerGroup.headers.map((header) => {
                              return (
                                 <th
                                    key={header.id}
                                    colSpan={header.colSpan}
                                    style={{
                                       width: `${header.column.getSize()}px`,
                                       maxWidth: `${header.column.getSize()}px`,
                                    }}
                                    {...{
                                       className: header.column.getCanSort() ? `${header.column.getIsSorted() ? `sorted_head` : ``}` : 'normal_th',
                                       onClick: header.column.getToggleSortingHandler(),
                                    }}
                                 >
                                    {header.isPlaceholder ? null : (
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
                                    )}
                                 </th>
                              )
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
                        virtualizer.getVirtualItems().map((virtualRow, index) => {
                           const row = rows[virtualRow.index]
                           return (
                              <tr
                                 key={row.id}
                                 className="td_rows"
                                 style={{
                                    height: `${virtualRow.size}px`,
                                    transform: `translateY(${virtualRow.start - index * virtualRow.size}px)`,
                                 }}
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
                                             rawStyle: cell?.column?.columnDef?.rawStyle ?? '',
                                             action: cell.column.id === 'action', //&& !!isScroll ? 'true' : 'false'
                                             style: {
                                                width: `${cell.column.getSize()}px`,
                                                maxWidth: `${cell.column.getSize()}px`,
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
            </div>
         </TableContainer>
      </StyledTableContainer>
   )
}

const StyledTableContainer = styled.div`
   height: ${(props) => props.height ?? 500}px;
   overflow: auto;
   position: relative;
`
