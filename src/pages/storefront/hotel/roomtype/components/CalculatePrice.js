import { Button, TextInput } from 'components/custom'
import React, { useEffect } from 'react'
import styled from 'styled-components'
import { AiOutlinePercentage, AiOutlineDollarCircle, AiOutlineMinus, AiOutlinePlus } from 'react-icons/ai'
import { CommaToPrice } from 'utils/CellRenders'
const CalculatePrice = ({ field, index, update, basicPrice }) => {
   useEffect(() => {
      if (basicPrice) {
         handleCalculate()
      }
   }, [basicPrice, field?.impactSide, field?.impactType, field?.impactValue])

   const handleCalculate = () => {
      if (basicPrice) {
         let addon = 0
         if (field?.impactType === 'percentage') {
            addon = CommaToPrice(basicPrice) * (CommaToPrice(field?.impactValue ?? 0) / 100)
            handlePrice(addon)
         } else {
            handlePrice(CommaToPrice(field?.impactValue ?? 0))
         }
      }
   }

   const handlePrice = (value) => {
      if (field?.impactSide === 'increase') {
         update(index, { ...field, price: CommaToPrice(basicPrice) + value })
      } else {
         update(index, { ...field, price: CommaToPrice(basicPrice) - value })
      }
   }

   return (
      <StyledCalculate>
         <div className="item_title">{field.guestCount} үйлчлүүлэгчид зориулсан үнэ</div>
         <div className="item_wrapper">
            <div className="item">
               <Button
                  className="zeroRightBorder"
                  icon={<AiOutlinePercentage />}
                  onClick={() => update(index, { ...field, impactType: 'percentage' })}
                  variant={field?.impactType === 'percentage' ? 'primary' : 'secondary'}
                  disabled={field.isDefault}
               />
               <Button
                  disabled={field.isDefault}
                  className="zeroLeftBorder"
                  icon={<AiOutlineDollarCircle />}
                  onClick={() => update(index, { ...field, impactType: 'fixed' })}
                  variant={field?.impactType === 'fixed' ? 'primary' : 'secondary'}
               />
            </div>
            <div className="item">
               <Button
                  disabled={field.isDefault}
                  className="zeroRightBorder"
                  icon={<AiOutlinePlus />}
                  onClick={() => update(index, { ...field, impactSide: 'increase' })}
                  variant={field?.impactSide === 'increase' ? 'primary' : 'secondary'}
               />
               <Button
                  disabled={field.isDefault}
                  className="zeroLeftBorder"
                  icon={<AiOutlineMinus />}
                  onClick={() => update(index, { ...field, impactSide: 'decrease' })}
                  variant={field?.impactSide === 'decrease' ? 'primary' : 'secondary'}
               />
            </div>
            <TextInput
               disabled={field.isDefault}
               addonAfter={field?.impactType === 'percentage' ? '%' : '₮'}
               isNumeric
               label=""
               value={field?.impactValue}
               onChange={(name, value) => update(index, { ...field, impactValue: CommaToPrice(value) })}
            />
            <TextInput disabled addonAfter="₮" isNumeric label="" value={field.price} />
         </div>
      </StyledCalculate>
   )
}

export default CalculatePrice
const StyledCalculate = styled.div`
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   margin-bottom: 24px;
   .item_title {
      margin-bottom: 12px;
   }
   .item_wrapper {
      display: flex;
      gap: 24px;
      .item {
         display: flex;
         .zeroRightBorder {
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
         }
         .zeroLeftBorder {
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
         }
      }
   }
`
