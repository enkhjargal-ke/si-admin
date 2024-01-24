import React, { useEffect, useState } from 'react';
import { DayPicker, useNavigation } from 'react-day-picker';
import { mn } from 'date-fns/locale';
import { format, parseISO } from 'date-fns';
import { Popover } from '.';
import styled from 'styled-components';
import { Date, RightArrow } from './assets/svgs';
import { Label, ErrorMessage } from 'components/custom';
import 'react-day-picker/dist/style.css';
import { Controller } from 'react-hook-form';
import { TextInputStyle } from './TextInput';

const DatePicker = ({ width, tooltip, label, className, onlyInp, ...props }) => {
   // const [tempValue, setTempValue] = useState(undefined);
   const [isOpen, setIsOpen] = useState(false);

   // console.log(tempValue === '' && tempValue);

   return (
      <TextInputStyle className={className} justinp={onlyInp ? onlyInp?.toString() : ``}>
         <Label {...{ label, tooltip }} required={props?.rules?.required} />
         {props?.control ? (
            <Controller
               control={props?.control}
               name={props.name}
               rules={props.rules}
               render={({ field, fieldState }) => {
                  // delete field.ref;
                  // console.log(field)
                  return (
                     <Popover
                        sideOffset={10}
                        open={isOpen}
                        onOpenChange={setIsOpen}
                        content={<DateContent {...field} onChange={(event) => field.onChange(event)} setIsOpen={setIsOpen} />}
                     >
                        {/* <TextInput
                           error={fieldState?.error}
                           onlyInp
                           name={field.name}
                           ref={field.ref}
                           value={tempValue === '' || tempValue ? tempValue : field?.value ? format(field?.value, 'yyyy-MM-dd') : ''}
                           onChange={(_, event) => setTempValue(event)}
                           // {...field}
                           onBlur={() => setTempValue(field?.value ? format(field?.value, 'yyyy-MM-dd') : '')}
                           onFocus={() => setTempValue('')}
                           // onBlur={() => this.inputField.value = ""}
                           addonAfter={<Date />}
                           placeholder={field?.value ? format(field?.value, 'yyyy-MM-dd') : `Сонгох`}
                        /> */}
                        {/* <ErrorMessage error={fieldState?.error} /> */}
                        <StyledTrigger
                           width={width}
                           type="button"
                           active={field?.value ? format(field?.value, 'yyyy-MM-dd') : undefined}
                           error={fieldState?.error}
                        >
                           <span className="holder">{field?.value ? format(field?.value, 'yyyy-MM-dd') : `Сонгох`}</span> <Date />
                           <ErrorMessage error={fieldState?.error} />
                        </StyledTrigger>
                     </Popover>
                  );
               }}
            />
         ) : (
            <Popover
               open={isOpen}
               onOpenChange={setIsOpen}
               sideOffset={10}
               content={
                  <DateContent
                     {...props}
                     onChange={(e) => props.onChange(props.register?.name ?? props.name, e, 'date')}
                     setIsOpen={setIsOpen}
                  />
               }
            >
               <StyledTrigger
                  width={width}
                  type="button"
                  active={props?.value ? format(props?.value, 'yyyy-MM-dd') : undefined}
                  error={props?.error}
               >
                  <span className="holder">{props?.value ? format(props?.value, 'yyyy-MM-dd') : `Сонгох`}</span>

                  <Date />
                  <ErrorMessage error={props?.error} />
               </StyledTrigger>
            </Popover>
         )}
      </TextInputStyle>
   );
};

export default DatePicker;

// const StyledInput = styled(TextInputStyle)`
//    font-size: ${(props) => props.theme.fs2};
// `;

// const StyledTriggerInput = styled.div`

// `

const StyledTrigger = styled.button`
   position: relative;
   background-color: ${(props) => props.theme.boxBackground};
   padding: 0px 14px;
   height: 36px;
   border: 1px solid ${(props) => props.theme.borderColor};
   border-radius: ${(props) => props.theme.halfBorderRadius};
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 10px;
   .holder {
      color: ${(props) => props.theme.lightTextColor};
      opacity: 0.7;
   }
   width: ${(props) => props.width ?? `220px`};
   ${(props) => (props.error ? `border: 1px solid ${props.theme.dangerColor} !important;` : ``)}
   ${(props) =>
      props.active
         ? `
         .holder{
            color: ${props.theme.textColor};
            font-weight: ${props.theme.fontSemiBold};
            opacity: 1;
         }
   
   `
         : ``}
   svg {
      color: ${(props) => props.theme.mainColor};
   }
   &:hover {
      background-color: ${(props) => props.theme.lightMainColor};
      color: ${(props) => props.theme.textColor};
   }
`;

// const NU_LOCALE = 'ar-u-nu-arab';

const DateContent = ({ setIsOpen, ...props }) => {
   const [selected, setSelected] = React.useState('');

   const clickHandle = (value) => {
      // setSelected(value);
      props.onChange?.(format(value, "yyyy-MM-dd'T'HH:mm:ss'Z'"));
      setIsOpen(false);
   };

   useEffect(() => {
      if (props?.value) {
         const formatted = format(props?.value, 'yyyy-MM-dd');
         setSelected(parseISO(formatted));
      }
   }, [props?.value]);

   return (
      <DayPicker
         mode="single"
         locale={mn}
         ISOWeek
         components={{
            Caption: CustomCaption,
         }}
         selected={selected}
         onSelect={clickHandle}
         // footer={<FooterAction />}
      />
   );
};

function CustomCaption(props) {
   const { goToMonth, nextMonth, previousMonth } = useNavigation();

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
   );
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
`;
