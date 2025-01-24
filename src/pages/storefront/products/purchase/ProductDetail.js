import React, { useEffect, useState } from 'react'
import ImagesAction from '../container/ImagesAction'
import styled from 'styled-components'
import { AiOutlineMinus } from 'react-icons/ai'
import { IoIosArrowRoundForward } from 'react-icons/io'
import { FiPlus } from 'react-icons/fi'
import { useNavigate, useParams } from 'react-router-dom'
import { IoCheckmarkCircleOutline } from 'react-icons/io5'
import { Button, Table, Checkbox, TagActive, TooltipComponent } from 'components/custom'
import { CommaPrice } from 'utils/CellRenders'
import { useForm } from 'react-hook-form'
import { addToCart } from 'utils/hooks/useZustand'
import messageAlert from 'utils/MessageAlert'

const ProductDetail = ({ product, onSuccess }) => {
   const { storeid } = useParams()
   const navigate = useNavigate()

   const { products, setProducts } = addToCart()
   const { watch, setValue } = useForm({ defaultValues: { variants: [] } })
   const [quantity, setQuantity] = useState(1)

   const rowAction = (name, condition, rowIndex) => {
      setQuantity(1)
      if (name === 'selected' && condition) {
         const newOne = watch('variants')?.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : { ...item, [name]: false }))
         setValue('variants', newOne)
         return
      }
      const newOne = watch('variants')?.map((item, index) => (index === rowIndex ? { ...item, [name]: condition } : item))
      setValue('variants', newOne)
   }

   useEffect(() => {
      if (products?.some((item) => item.product_id === product?.id) && !product?.hasVariants) {
         messageAlert('Сагсанд нэмэгдсэн бүтээгдэхүүн байна!', 'error')
         // setCurrentTab('edit')
         navigate(`/webspaces/${storeid}/products/checkout`)
      }
      if (product?.hasVariants) {
         // if (!isFetching) {
         const variants = product?.variants?.map((el) => ({
            ...el,
            isOrdered: products?.some((item) => item?.variant_id === el?.id),
            // selected: index === 0,
            rowAction: rowAction,
            vname: Object.keys(el.options ?? {})
               ?.map((item) => el.options?.[item])
               .join(' | '),
         }))
         const selectedVariants = variants?.filter((item) => item.isOrdered) ?? []
         const nonSelectedVariants = variants?.filter((item) => !item.isOrdered)?.map((el, index) => ({ ...el, selected: index === 0 })) ?? []
         setValue('variants', [...selectedVariants, ...nonSelectedVariants])
      }
      // }
   }, [product?.id])

   const selectedProd = watch('variants')?.find((item) => item.selected)
   const isWithVariant = product?.variants?.length > 0 && product?.hasVariants

   const mainInfo = {
      sellingPrice: isWithVariant ? selectedProd?.sellingPrice : product?.sellingPrice,
      price: isWithVariant ? selectedProd?.price : product?.price,
      stock: isWithVariant ? selectedProd?.stock : product?.stock,
      canSupply: isWithVariant ? selectedProd?.canSupply : product?.canSupply,
   }

   const AddProductAction = () => {
      setProducts({
         product_id: product?.id,
         variant_id: selectedProd?.id,
         quantity: quantity,
         discount_id: product?.discount?.id,
      })
      onSuccess?.()
   }

   const quantityHandle = (type) => {
      if (type === 'increase') {
         setQuantity((prev) => prev + 1)
         return
      }
      setQuantity((prev) => (prev > 1 ? prev - 1 : prev))
   }

   return (
      <StyledProductDetail isWithVariant={isWithVariant}>
         <div className={`main_section ${isWithVariant ? `with_variant` : ``}`}>
            {!isWithVariant && <ImagesAction state={{ ...product, images: product.images?.slice(0, 3) }} fromDetail />}
            <div className="info_section">
               <div className="sector initial_info">
                  <div>
                     {!isWithVariant && (
                        <div className="category">
                           {product.categories?.map((item, index) => {
                              return (
                                 <div key={index} className="category_item">
                                    {item.name} {product.categories.length !== index + 1 && <IoIosArrowRoundForward />}
                                 </div>
                              )
                           })}
                        </div>
                     )}
                     <div className="title">{product.name}</div>
                     {isWithVariant && <TagActive className="vname">{selectedProd?.vname}</TagActive>}
                  </div>
                  {isWithVariant && (
                     <div className="image">
                        <img src={selectedProd?.images?.[0] ?? product?.image} alt="product_image" />
                     </div>
                  )}
               </div>
               <div className="sector flex_sector">
                  <div className="price">
                     <div className="field">Үнэ:</div>
                     <div className="value">
                        {CommaPrice(mainInfo?.sellingPrice)}₮ <div className="prev_price">{mainInfo?.sellingPrice !== mainInfo?.price && `${CommaPrice(mainInfo?.price)}₮`}</div>
                     </div>
                  </div>
                  <div className="price">
                     <div className="field">Үлдэгдэл:</div>
                     <div className="value">{mainInfo?.stock}</div>
                  </div>
               </div>

               {mainInfo.stock < 1 && !mainInfo?.canSupply ? (
                  <div className="error_mesage">Үлдэгдэл дууссан бүтээгдэхүүн учир худалдах авалт хийх боломжгүй</div>
               ) : (
                  <div className="sector flex_sector action_sector">
                     <QuantityActions {...{ quantityHandle, quantity, mainInfo }} />
                     <Button
                        onClick={AddProductAction}
                        icon={<FiPlus />}
                        variant="secondary"
                        disabled={(mainInfo.stock < 1 && !mainInfo?.canSupply) || (!selectedProd && product.hasVariants)}
                        width="100%"
                        sizes="lg"
                     >
                        Сагсанд нэмэх
                     </Button>
                  </div>
               )}
               {mainInfo?.canSupply && (
                  <TagActive className="active_message">
                     <IoCheckmarkCircleOutline /> Үлдэгдэлээс үл хамааран худалдан авалт хийх боломжтой
                  </TagActive>
               )}
            </div>
         </div>
         {isWithVariant && (
            <div className="custom_table">
               <Table
                  editable
                  hideHead
                  hidePagination
                  // loading={isFetching}
                  data={watch('variants')}
                  // columns={columnDef?.filter((item) => !skipKeys.includes(item.accessorKey))}
                  columns={columnDef}
               />
            </div>
         )}
      </StyledProductDetail>
   )
}

export default ProductDetail

export const QuantityActions = ({ quantityHandle, quantity, mainInfo, smSize, addition }) => {
   return (
      <StyledQuantity smsize={smSize}>
         <Button disabled={quantity === 1} onClick={() => quantityHandle?.('decrease')} className={`count_btn ${smSize ? `btn_sm` : ``}`} variant="secondary">
            <AiOutlineMinus />
         </Button>
         <div className="count">{addition ? addition : quantity ?? 0}</div>
         <Button
            disabled={mainInfo?.stock <= quantity && !mainInfo?.canSupply}
            onClick={() => quantityHandle?.('increase')}
            className={`count_btn ${smSize ? `btn_sm` : ``}`}
            variant="secondary"
         >
            <FiPlus />
         </Button>
      </StyledQuantity>
   )
}

const StyledQuantity = styled.div`
   display: flex;
   align-items: center;
   gap: 3px;
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: 10px;
   padding: ${(props) => (props.smsize ? `0px` : `2px`)};
   .count_btn {
      padding: 0px;
      width: 32px;
      svg {
         font-size: 24px;
      }
   }
   .btn_sm {
      width: 20px;
      height: 20px;
      border-radius: 4px;
   }
   .count {
      display: flex;
      justify-content: center;
      width: 38px;
      font-size: ${(props) => props.theme.fs4};
      font-weight: ${(props) => props.theme.fontBold};
      text-align: center;
   }
`

const StyledProductDetail = styled.div`
   padding-top: 10px;
   display: grid;
   grid-template-columns: ${(props) => (props.isWithVariant ? `42% 1fr` : `1fr`)};
   gap: 50px;
   .custom_table {
      max-height: 300px;
      overflow-y: auto;
      overflow-x: hidden;
   }
   .main_section {
      display: grid;
      grid-template-columns: 17% 1fr;
      grid-template-columns: ${(props) => (props.isWithVariant ? `17% 1fr` : `25% 1fr`)};
      gap: 30px;
      row-gap: 16px;
      .error_mesage {
         color: ${(props) => props.theme.dangerColor};
         padding: 10px;
      }
      .active_message {
         // padding: 10px;
         width: 100%;
         dispaly: flex;
         justify-content: center;
         svg {
            color: green;
         }
      }
      .info_section {
         .sector {
            border-bottom: 1px dashed rgba(0, 0, 0, 0.1);
            padding-bottom: 18px;
            margin-bottom: 18px;

            .price {
               font-weight: ${(props) => props.theme.fontSemiBold};
               .field {
                  color: ${(props) => props.theme.lightTextColor};
                  font-size: ${(props) => props.theme.fs2};
                  margin-bottom: 14px;
               }
               .values {
                  display: flex;
                  gap: 10px;
                  flex-wrap: wrap;
                  .inactive_tag {
                     border-color: ${(props) => props.theme.sectionBorderColor};
                     color: ${(props) => props.theme.lightTextColor};
                     background-color: ${(props) => props.theme.boxBackground};
                     cursor: pointer;
                     &:hover {
                        background: ${(props) => props.theme.bgHover};
                     }
                  }
               }
               .value {
                  font-size: ${(props) => props.theme.fs4};
                  // color: ${(props) => props.theme.mainColor};
                  font-weight: ${(props) => props.theme.fontBold};
                  display: flex;
                  align-items: center;
                  gap: 30px;
                  .prev_price {
                     color: ${(props) => props.theme.lightTextColor};
                     opacity: 0.6;
                     text-decoration: line-through;
                  }
               }
            }
            .category {
               display: flex;
               align-items: center;
               gap: 8px;
               margin-bottom: 20px;
               .category_item {
                  display: flex;
                  align-items: center;
                  gap: 8px;
                  color: ${(props) => props.theme.lightTextColor};
                  svg {
                     font-size: 18px;
                  }
               }
            }
         }
         .flex_sector {
            display: grid;
            align-items: center;
            grid-template-columns: 1fr 1fr;
         }
         .initial_info {
            display: grid;
            grid-template-columns: 1fr 16%;
            .image {
               img {
                  border-radius: 8px;
                  aspect-ratio: 1/1;
                  max-height: 200px;
                  object-fit: cover;
               }
            }
         }
         .action_sector {
            grid-template-columns: auto 1fr;
            gap: 25px;
            border: none;
            padding-bottom: 0px;
            margin-bottom: 20px;
         }
      }
      .title {
         font-size: ${(props) => props.theme.fs4};
         font-weight: ${(props) => props.theme.fontBold};
      }
      .vname {
         margin-top: 16px;
         // font-size: ${(props) => props.theme.fs};
         padding: 2px 10px;
      }
   }
   .with_variant {
      grid-template-columns: 1fr;
   }
`

const StyledButton = styled.div`
   .styled_button {
      width: 30px;
      height: 30px;
      padding: 0px;
      border-radius: 50px;
      svg {
         font-size: 20px;
      }
   }
`

import { IoBagCheckSharp } from 'react-icons/io5'

const columnDef = [
   {
      header: 'Сонгох',
      accessorKey: 'selected',
      size: 60,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return (
            <StyledCheck>
               {row?.original?.isOrdered ? (
                  <TooltipComponent content="Бүтээгдэхүүн сонгогдсон байна">
                     <StyledButton>
                        <Button disabled variant="secondary" className="styled_button">
                           <IoBagCheckSharp />
                        </Button>
                     </StyledButton>
                  </TooltipComponent>
               ) : (
                  <Checkbox
                     // disabled={row?.original?.isOrdered}
                     checked={getValue()}
                     onChange={(e) => (row.original?.rowAction ? row.original?.rowAction('selected', e, row.index) : null)}
                  />
               )}
            </StyledCheck>
         )
      },
   },
   {
      header: 'Төрөл',
      accessorKey: 'vname',
      enableSorting: false,
      size: 80,
   },
   {
      header: 'Төрөлийн үнэ',
      accessorKey: 'price',
      size: 80,
      enableSorting: false,
      cell: ({ getValue }) => {
         return <span>{CommaPrice(getValue('price'))}</span>
      },
   },
   {
      header: 'Үлдэгдэл',
      accessorKey: 'stock',
      size: 70,
      enableSorting: false,
      cell: ({ row, getValue }) => {
         return (
            <span>
               {CommaPrice(getValue('price'))} {row?.original.canSupply ? `- харгалзахгүй` : ``}
            </span>
         )
      },
   },
   // {
   //    header: 'Can supply',
   //    accessorKey: 'canSupply',
   //    size: 70,
   //    enableSorting: false,
   //    cell: ({ getValue }) => {
   //       return <Switch checked={getValue()} />
   //    },
   // },
   // {
   //    header: 'Зураг',
   //    accessorKey: 'images',
   //    size: 130,
   //    enableSorting: false,
   //    cell: ({ getValue }) => {
   //       return (
   //          <StyledImages>
   //             {getValue()
   //                ?.slice(0, 2)
   //                ?.map((item, index) => {
   //                   // if (index > 2) return;
   //                   return (
   //                      <div key={index} className="image_item">
   //                         <img src={item} alt="img" />
   //                      </div>
   //                   )
   //                })}

   //             {getValue()?.length > 2 && <div className="addition">+{getValue()?.length - 2}</div>}
   //          </StyledImages>
   //       )
   //    },
   // },
]

const StyledCheck = styled.div`
   display: flex;
   justify-content: center;
`
