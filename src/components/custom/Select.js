import React, { forwardRef, useState } from 'react'
import * as Select from '@radix-ui/react-select'
import styled, { keyframes } from 'styled-components'
import { DownArrow, CheckOnly } from './assets/svgs'
import { CgClose } from 'react-icons/cg'

const SelectInput = forwardRef(({ options, disabled, trigger, width, triggerClassName = '', ...props }, forwardRef) => {
   const [key, setKey] = useState(+new Date())
   // saijruulaad buh gazar ashigla
   return (
      <Select.Root key={key} disabled={disabled} defaultValue={props.defaultValue} value={!!props.value || props.value?.length > 0 ? props.value : undefined} onValueChange={props.onChange}>
         {trigger ? (
            <Select.SelectTrigger asChild>
               <div>{trigger}</div>
            </Select.SelectTrigger>
         ) : (
            <SelectTrigger width={width} height={props.height ?? ''} className={` input-${props.sizes ?? `md`} ${triggerClassName}`}>
               <Select.Value className="values" placeholder={<span className="text-primary-500">{props.placeholder ?? 'Сонго...'}</span>} />
               {!props.hideIcon &&
                  (!props.value || !props.withCloseIcon ? (
                     <SelectIcon>
                        <DownArrow />
                     </SelectIcon>
                  ) : (
                     <SelectIcon
                        onClick={(e) => {
                           e.stopPropagation()
                           props.onChange?.(undefined)
                           setKey(+new Date())
                        }}
                     >
                        <CgClose />
                     </SelectIcon>
                  ))}
            </SelectTrigger>
         )}
         <Select.Portal>
            <SelectContent position="popper" sideOffset={6} ref={forwardRef}>
               <Select.ScrollUpButton />
               <ScrollButtonStyles>
                  <DownArrow />
               </ScrollButtonStyles>
               <SelectViewport>
                  {options?.map((el, ind) => {
                     return (
                        <Option key={ind} disabled={el.disabled} value={el.value}>
                           {el.label ?? el.value}
                        </Option>
                     )
                  })}
               </SelectViewport>
               <ScrollButtonStyles2>
                  <DownArrow />
               </ScrollButtonStyles2>
            </SelectContent>
         </Select.Portal>
      </Select.Root>
   )
})

SelectInput.displayName = 'SelectInput'
export default SelectInput

export const Option = ({ children, ...props }) => {
   return (
      <StyledItem {...props}>
         <StyledItemIndicator>
            <CheckOnly />
         </StyledItemIndicator>
         <StyledText>{children}</StyledText>
      </StyledItem>
   )
}

const StyledText = styled(Select.ItemText)`
   // text-overflow: ellipsis;
   // white-space: nowrap;
   // overflow: hidden;
   // max-width: 100%;
   // width: 100%;
`

const SelectIcon = styled(Select.SelectIcon)`
   color: ${(props) => props.theme.lightTextColor};
   display: flex;
   svg {
      opacity: 0.5;
      fill: ${(props) => props.theme.lightTextColor};
      height: 18px;
      width: 18px;
   }
`

// zoriulaad style bichigdsen
const SelectTrigger = styled(Select.SelectTrigger)`
   border: 1px solid ${(props) => props.theme.borderColor};
   display: flex;
   align-items: center;
   justify-content: space-between;
   font-weight: ${(props) => props.theme.fontSemiBold};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   padding: 5px 10px;
   padding-left: 10px;
   padding-right: 5px;
   height: ${(props) => props.height ?? `auto`};
   gap: 8px;
   background-color: ${(props) => props.theme.boxBackground};
   color: ${(props) => props.theme.lightTextColor};
   font-size: ${(props) => props.theme.fs};
   font-weight: ${(props) => props.theme.fontSemiBold};
   box-shadow: 0 1px 5px -2px rgba(0, 0, 0, 0.057);
   width: ${(props) => props.width ?? `fit-content`};
   // width:fit-content;
   min-width: ${(props) => (props.width ? `${props.width}px` : `60px`)};
   overflow: hidden;
   letter-spacing: 0.3px;
   .input-sm {
      font-size: ${(props) => props.theme.fs};
      height: ${(props) => props.theme.heightSm}px;
   }
   .input-md {
      font-size: ${(props) => props.theme.fs2};
      height: ${(props) => props.theme.heightMd}px;
   }
   &[data-placeholder] {
      color: ${(props) => (props.theme.isDark ? `rgba(255,255,255, 0.4)` : `rgba(0,0,0, 0.4)`)} !important;
   }
   svg {
      width: 18px;
      height: 18px;
      fill: ${(props) => props.theme.lightTextColor};
   }
   &:hover {
      background-color: ${(props) => props.theme.lightMainColor};
   }
   &[data-placeholder] {
      color: ${(props) => props.theme.lightTextColor};
   }
   &[data-disabled] {
      opacity: 0.6;
   }
`

const contentShow = keyframes`
    0% { opacity: 0; transform: scale(0.94); }
    100% { opacity: 1; transform: scale(1); }
`

const contentClose = keyframes`
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.94); }
`

const SelectContent = styled(Select.Content)`
   letter-spacing: 0.3px;
   overflow: hidden;
   background-color: ${(props) => props.theme.boxBackground};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   box-shadow: 0px 10px 38px -10px rgba(22, 23, 24, 0.35), 0px 10px 20px -15px rgba(22, 23, 24, 0.2);
   animation-duration: 200ms;
   animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
   z-index: 1003;
   // width: var(--radix-select-trigger-width);
   max-height: var(--radix-select-content-available-height);
   transform: scale(1);
   will-change: transform, opacity;
   .grouptitle {
      background-color: ${(props) => props.theme.inputBackground};
      border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
      border-top: 1px solid ${(props) => props.theme.sectionBorderColor};
      padding: 10px;
      color: ${(props) => props.theme.lightTextColor};
   }
   &[data-state='open'] {
      animation-name: ${contentShow};
   }
   &[data-state='closed'] {
      animation-name: ${contentClose};
   }
`

const SelectViewport = styled(Select.Viewport)`
   padding: 5px;
`

const StyledItem = styled(Select.Item)`
   line-height: 1;
   color: ${(props) => props.theme.textColor};
   font-size: ${(props) => props.theme.fs2};
   border-radius: 3px;
   display: flex;
   align-items: center;
   padding: 10px 0px;
   padding-left: 30px;
   max-width: 100%;
   position: relative;
   cursor: pointer;
   user-select: none;
   &[data-disabled] {
      opacity: 0.6;
      // pointer-events: none;
   }
   &[data-state='checked'] {
      background-color: ${(props) => props.theme.lightMainColor};
   }
   &:hover {
      background-color: ${(props) => props.theme.lightMainColor};
   }
   &[data-highlighted] {
      outline: none;
      background-color: ${(props) => props.theme.lightMainColor};
   }
`

// const SelectSeparator = styled(Select.Separator)`
//    height: 1px;
//    margin: 6px 0px;
//    background-color: ${(props) => props.theme.sectionBorderColor};
// `;

const StyledItemIndicator = styled(Select.ItemIndicator)`
   position: absolute;
   left: 0;
   width: 25px;
   display: inline-flex;
   align-items: center;
   justify-content: center;
   svg {
      fill: ${(props) => props.theme.mainColor};
   }
`

const ScrollButtonStyles = styled(Select.ScrollUpButton)`
   display: flex;
   align-items: center;
   justify-content: center;
   height: 25px;
   background-color: white;
   color: ${(props) => props.theme.mainColor};
   cursor: default;
`

const ScrollButtonStyles2 = styled(Select.ScrollDownButton)`
   display: flex;
   align-items: center;
   justify-content: center;
   height: 25px;
   background-color: white;
   color: ${(props) => props.theme.mainColor};
   cursor: default;
   svg {
      transform: rotate(180deg);
   }
`
// const SelectScrollUpButton = styled(, scrollButtonStyles)``
