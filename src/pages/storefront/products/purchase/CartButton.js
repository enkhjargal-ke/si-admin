import React, { useEffect } from 'react'
import styled from 'styled-components'
import { BsCart3 } from 'react-icons/bs'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from 'components/custom'
import { addToCart } from 'utils/hooks/useZustand'

export const useStorageProducts = () => {
   const { setMassProducts } = addToCart()
   useEffect(() => {
      const items = JSON.parse(localStorage.getItem('products_order'))
      if (items?.length > 0) {
         setMassProducts(items)
      }
   }, [])
}

const CartButton = ({ navCheckout }) => {
   const { storeid } = useParams()
   const navigate = useNavigate()
   const { products } = addToCart()
   useStorageProducts()

   if (products?.length < 1) {
      return null
   }

   return (
      <StyledButton>
         <Button
            onClick={() => (navCheckout ? navCheckout?.() : navigate(`/webspaces/${storeid}/products?pos_checkout=true`))}
            sizes="lg"
            fullradius
            variant="secondary"
            className="float_button"
         >
            <BsCart3 />
            {products?.length > 0 && <div className="notification">{products?.length}</div>}
         </Button>
      </StyledButton>
   )
}

export default CartButton

const StyledButton = styled.div`
   position: fixed;
   bottom: 34px;
   right: 34px;
   z-index: 5;
   .float_button {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 46px;
      height: 46px;
      padding: 0px;
      box-shadow: 0 2px 0 rgba(55, 5, 255, 0.06);
      overflow: visible;
      svg {
         font-size: 29px;
      }
      .notification {
         position: absolute;
         height: 23px;
         width: 23px;
         top: -9px;
         right: -9px;
         background-color: ${(props) => props.theme.dangerColor};
         display: flex;
         align-items: center;
         justify-content: center;
         z-index: 6;
         border-radius: 100px;
         color: #fff;
         font-weight: 600;
         font-size: 12px;
      }
   }
`
