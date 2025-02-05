import React, { useState } from 'react'
import { WrapperBox } from 'utils/elements/Styles'
import styled from 'styled-components'
import { CommaPrice } from 'utils/CellRenders'
import { TooltipComponent, Dialog, Table, Skeleton } from 'components/custom'
import Checkout from './Checkout'
import Ripple from 'components/custom/utils/Ripple'
import { addToCart } from 'utils/hooks/useZustand'
import ProductDetail from './ProductDetail'
import { initialAction } from 'utils/config/enums'
import { useProductsFilterSearch, FilterDialogComponent } from '../component/UseProductsFilters'

const POSCheckout = () => {
   const [isOpen, setIsOpen] = useState(false)
   const { pagination, setPagination, filterAsset, search, FilterActionComponent, searchValue, isLoading, data, filters, setFilters } = useProductsFilterSearch()
   const [select, setSelect] = useState(initialAction)
   const { products, setProducts, setMassProducts } = addToCart()

   const AddProductAction = (item) => {
      if (item.variants?.length > 0) {
         setSelect({ isOpen: true, data: item })
         return
      }

      if (!products?.find((el) => el.product_id === item.id)) {
         setProducts({
            product_id: item?.id,
            // variant_id: item?.id,
            quantity: 1,
            discount_id: item?.discount?.id,
         })
         return
      }

      setMassProducts(
         products?.map((el) => {
            if (item?.variant_id && el.variant_id === item.id) {
               return { ...el, quantity: el.quantity + 1 }
            }
            if (!item?.variant_id && el.product_id === item.id) {
               return { ...el, quantity: el.quantity + 1 }
            }
            return el
         })
      )
   }

   return (
      <StyledPOSCheckout>
         <Table
            asTable={
               isLoading ? (
                  <div className="product_list">
                     <Skeleton height="100px" styles="margin-bottom:4px;" />
                     <Skeleton height="100px" styles="margin-bottom:4px;" />
                     <Skeleton height="100px" styles="margin-bottom:4px;" />
                  </div>
               ) : (
                  <div className="product_list">
                     {data?.data?.hits?.hits
                        ?.map((item) => ({ id: item._id, ...item?._source }))
                        ?.map((item, index) => {
                           const findProd = products?.find((el) => el.product_id === item.id)
                           let isDisable = false
                           if (findProd && !item.canSupply) {
                              isDisable = findProd?.quantity >= item.stock
                           }
                           // mainInfo?.stock <= quantity && !mainInfo?.canSupply
                           return (
                              <WrapperBox
                                 onClick={() => (isDisable ? null : AddProductAction(item))}
                                 className={`product_card ${isDisable ? `product_card_disabled` : ``}`}
                                 padding="10px"
                                 key={index}
                              >
                                 <div className="prod_img">
                                    <img src={item.image} alt={item?.name} />
                                 </div>
                                 <div className="text_section">
                                    <TooltipComponent delayDuration={200} content={item?.name}>
                                       <div className="name one_line">{item?.name}</div>
                                    </TooltipComponent>
                                    <div className="price"> {CommaPrice(item?.price)}₮</div>
                                 </div>
                                 <Ripple /> {/*disable deer ajillahgui */}
                              </WrapperBox>
                           )
                        })}
                  </div>
               )
            }
            headAction={<FilterActionComponent setIsOpen={setIsOpen} />}
            isHideColumnAction
            isLoading={isLoading}
            setSearch={(val) => searchValue(val)}
            searchValue={search}
            hideTable
            manualPagination
            pagination={pagination}
            setPagination={setPagination}
         />

         <FilterDialogComponent {...{ isOpen, setIsOpen, data, filterAsset, isLoading, filters, setFilters, isInventory: true }} />

         <WrapperBox className="right" padding="0px">
            <Checkout quickAction />
         </WrapperBox>

         <Dialog width={900} open={select.isOpen} onCancel={() => setSelect({ isOpen: false, data: {} })}>
            <ProductDetail product={select.data} onSuccess={() => setSelect({ isOpen: false, data: {} })} />
         </Dialog>
      </StyledPOSCheckout>
   )
}

export default POSCheckout

const StyledPOSCheckout = styled.div`
   display: grid;
   grid-template-columns: 1fr 28%;
   gap: 18px;
   .right {
      height: fit-content;
   }
   .product_list {
      height: fit-content;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
      gap: 16px;
      padding:16px;
      padding-top:0px;
      @media (max-width: 1300px) {
         grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
      }
      .text_section {
         padding-top: 12px;
         display: flex;
         flex-direction: column;
         justify-content: space-between;
         gap: 12px;
         .name {
            font-size: ${(props) => props.theme.fs2};
            font-weight: ${(props) => props.theme.fontSemiBold};
         }
         .price {
            // align-self: end;
            color: ${(props) => props.theme.mainColor};
            font-size: ${(props) => props.theme.fs2};
            font-weight: ${(props) => props.theme.fontBold};
         }
      }

      .product_card {
         position: relative;
         cursor: pointer;
         border: 1px solid rgba(0, 0, 0, 0);
         .prod_img {
            border-radius: 8px;
            background-color: ${(props) => props.theme.bgHover};
            img {
               width: 100%;
               aspect-ratio: 1/ 0.8;
               object-fit: cover;
               object-position: center;
               border-radius: 8px;
               transition: scale 0.3s ease;
            }
         }
         &:hover {
            border: 1px solid ${(props) => props.theme.sectionBorderColor};
            .prod_img {
               img {
                  scale: 1.1;
               }
            }
         }
      }
      .product_card_disabled {
         cursor: not-allowed;
         color: ${(props) => props.theme.lightTextColor} !important;
         background-color: ${(props) => props.theme.sectionBorderColor} !important;
         box-shadow: none !important;
         opacity: 0.6;
         &:hover {
            border: 1px solid transparent;
            .prod_img {
               img {
                  scale: 1;
               }
            }
         }
      }
   }
`
