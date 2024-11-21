import React, { forwardRef, useEffect, useState } from 'react'
import { DayPicker, useNavigation } from 'react-day-picker'
import { mn } from 'date-fns/locale'
import { format, formatISO, parseISO, isDate } from 'date-fns'
import { Popover } from '.'
import styled from 'styled-components'
import { Date as DateSvg, RightArrow } from './assets/svgs'
import { IoClose } from 'react-icons/io5'
import { Label, TextInput } from 'components/custom'
import 'react-day-picker/dist/style.css'
import { Controller } from 'react-hook-form'
import { TextInputStyle } from './TextInput'
import { endOfDay, startOfDay } from 'date-fns'

function isDateOrNot(dateValue) {
   if (dateValue) {
      if (isDate(new Date(dateValue))) {
         return format(dateValue, 'yyyy-MM-dd')
      }
      return ''
   }
   return ''
}

const DatePicker = ({ width, tooltip, label, sizes, radiusfull, className, typeOFDate, onlyInp, hideClose, ...props }) => {
   const [isOpen, setIsOpen] = useState(false)

   return (
      <TextInputStyle className={className} justinp={onlyInp ? onlyInp?.toString() : ``}>
         <Label {...{ label, tooltip }} required={props?.rules?.required} />
         {props?.control ? (
            <Controller
               control={props?.control}
               name={props.name}
               rules={props.rules}
               render={({ field, fieldState }) => {
                  return (
                     <Popover
                        sideOffset={10}
                        open={isOpen}
                        onOpenChange={setIsOpen}
                        content={<DateContent typeOFDate={typeOFDate} {...field} onChange={(event) => field.onChange(event)} setIsOpen={setIsOpen} />}
                     >
                        <TextInput
                           error={fieldState?.error}
                           onlyInp
                           sizes={sizes}
                           radiusfull={radiusfull}
                           name={field.name}
                           ref={field.ref}
                           value={isDateOrNot(field.value)}
                           onChange={() => setIsOpen(true)}
                           addonAfter={field.value ? <IoClose onClick={() => field.onChange('')} /> : <DateSvg />}
                           placeholder={!isDateOrNot(field.value) ? `Сонгох` : isDateOrNot(field.value)}
                        />
                     </Popover>
                  )
               }}
            />
         ) : (
            <Popover
               open={isOpen}
               onOpenChange={setIsOpen}
               sideOffset={10}
               content={<DateContent typeOFDate={typeOFDate} {...props} onChange={(e) => props.onChange(props.register?.name ?? props.name, e, 'date')} setIsOpen={setIsOpen} />}
            >
               <TextInput
                  radiusfull={radiusfull}
                  width={width}
                  error={props?.error}
                  sizes={sizes}
                  onlyInp
                  name={props.name}
                  // value={props?.value ? format(props?.value, 'yyyy-MM-dd') : ''}
                  value={isDateOrNot(props?.value)}
                  onChange={() => setIsOpen(true)}
                  addonAfter={hideClose ? '' : props?.value ? <IoClose onClick={() => props.onChange(props.register?.name ?? props?.name, null, 'date')} /> : <DateSvg />}
                  placeholder={props?.value ? format(props?.value, 'yyyy-MM-dd') : `Сонгох`}
               />
            </Popover>
         )}
      </TextInputStyle>
   )
}

export default DatePicker

// const StyledInput = styled(TextInputStyle)`
//    font-size: ${(props) => props.theme.fs2};
// `;

// const StyledTriggerInput = styled.div`

// `

// const StyledTrigger = styled.button`
//    position: relative;
//    background-color: ${(props) => props.theme.boxBackground};
//    padding: 0px 14px;
//    height: 36px;
//    border: 1px solid ${(props) => props.theme.borderColor};
//    border-radius: ${(props) => props.theme.halfBorderRadius};
//    display: flex;
//    align-items: center;
//    justify-content: space-between;
//    gap: 10px;
//    .holder {
//       color: ${(props) => props.theme.lightTextColor};
//       opacity: 0.7;
//    }
//    width: ${(props) => props.width ?? `220px`};
//    ${(props) => (props.error ? `border: 1px solid ${props.theme.dangerColor} !important;` : ``)}
//    ${(props) =>
//       props.active
//          ? `
//          .holder{
//             color: ${props.theme.textColor};
//             font-weight: ${props.theme.fontSemiBold};
//             opacity: 1;
//          }

//    `
//          : ``}
//    svg {
//       color: ${(props) => props.theme.mainColor};
//    }
//    &:hover {
//       background-color: ${(props) => props.theme.lightMainColor};
//       color: ${(props) => props.theme.textColor};
//    }
// `;

// const NU_LOCALE = 'ar-u-nu-arab';

export const DateContent = forwardRef(({ setIsOpen, typeOFDate, ...props }, ref) => {
   const [selected, setSelected] = React.useState('')

   const clickHandle = (value) => {
      // setSelected(value);
      if (typeOFDate === 'endOf') {
         value = endOfDay(value)
      }

      if (typeOFDate === 'startOf') {
         value = startOfDay(value)
      }

      props.onChange?.(formatISO(value, "yyyy-MM-dd'T'HH:mm:ss'Z'"))
      setIsOpen?.(false)
   }

   useEffect(() => {
      // console.log(new Date())
      // if (!!props?.value && isDate(new Date(props.value))) {
      //    const formatted = format(props?.value, 'yyyy-MM-dd')
      //    setSelected(parseISO(formatted))
      // }
      const formatted = isDateOrNot(props.value)
      if (formatted) {
         setSelected(parseISO(formatted))
         return
      }

      setSelected('')
   }, [props?.value])

   return (
      <DayPicker
         mode="single"
         locale={mn}
         ISOWeek
         ref={ref}
         components={{
            Caption: CustomCaption,
         }}
         // classNames={{
         //    day_range_middle:monthCaptionStyle
         // }}
         selected={selected}
         onSelect={clickHandle}
         // footer={<FooterAction />}
      />
   )
})

DateContent.displayName = 'DateContent'

export function CustomCaption(props) {
   const { goToMonth, nextMonth, previousMonth } = useNavigation()

   return (
      <StyledCaption>
         <button type="button" className="arrow left" disabled={!previousMonth} onClick={() => previousMonth && goToMonth(previousMonth)}>
            <RightArrow />
         </button>
         <span className="title">{`${props.displayMonth.getMonth() + 1} сар ${props.displayMonth.getFullYear()}`}</span>
         <button type="button" className="arrow" disabled={!nextMonth} onClick={() => nextMonth && goToMonth(nextMonth)}>
            <RightArrow />
         </button>
      </StyledCaption>
   )
}

// const FooterAction = () =>{
//    return(
//       <StyledFooter>
//          Өнөөөдөр
//       </StyledFooter>
//    )
// }
// const StyledFooter = styled.div`
//    display:flex;
//    align-items:center;
//    justify-content:center;
//    width:100%;
//    padding-top:12px;
//    border-top:1px solid ${props=>props.theme.sectionBorderColor};
//    color:${props=>props.theme.mainColor};
//    font-weight:${props=>props.theme.fontSemiBold};
//    font-size:${props=>props.theme.fs2};
//    cursor:pointer;
// `

const StyledCaption = styled.div`
   display: flex;
   align-items: center;
   justify-content: space-between;
   margin-bottom: 12px;
   .title {
      color: ${(props) => props.theme.textColor};
      font-weight: ${(props) => props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs2};
   }
   .arrow {
      all: unset;
      cursor: pointer;
      opacity: 0.8;
      border-radius: 8px;
      width: 24px;
      height: 24px;
      display: grid;
      place-items: center;
      svg {
         width: 15px;
         height: 15px;
         fill: ${(props) => props.theme.lightTextColor};
      }
      &:hover {
         background-color: ${(props) => props.theme.bgHover};
         opacity: 1;
         svg {
            fill: ${(props) => props.theme.textColor};
         }
      }
   }
   .left {
      rotate: 180deg;
   }
`
