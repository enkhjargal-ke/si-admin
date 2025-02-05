import React from 'react'
import { useRanger } from '@tanstack/react-ranger'
import styled from 'styled-components'
import { CommaPrice } from 'utils/CellRenders'

export const DayRanger = (props) => {
   const rangerRef = React.useRef(null)

   const rangerInstance = useRanger({
      getRangerElement: () => rangerRef.current,
      values: props.value ? [props.value] : [30],
      min: 0,
      max: 365,
      stepSize: 1,
      onChange: (instance) => {
         props.onAfterChange?.(instance.sortedValues?.at(0) ?? 0)
      },
   })

   return (
      <StyledRanger>
         <Track ref={rangerRef}>
            {rangerInstance.getTicks().map(({ value, key, percentage }) => {
               return Object.keys(marks).includes(value.toString()) ? (
                  <Tick key={key} percentage={percentage}>
                     <TickLabel>{marks[value].label}</TickLabel>
                  </Tick>
               ) : null
            })}
            {rangerInstance.getSteps().map(({ left, width }, i) => (
               <Segment key={i} index={i} left={left} width={width} />
            ))}
            {rangerInstance.handles().map(({ value, onKeyDownHandler, onMouseDownHandler, onTouchStart, isActive }, i) => (
               <Handle
                  key={i}
                  onKeyDown={onKeyDownHandler}
                  onMouseDown={onMouseDownHandler}
                  onTouchStart={onTouchStart}
                  role="slider"
                  aria-valuemin={rangerInstance.options.min}
                  aria-valuemax={rangerInstance.options.max}
                  aria-valuenow={value}
                  left={rangerInstance.getPercentageForValue(value)}
                  active={isActive}
               >
                  {/* {value} */}
                  <div className="value_pop">{value}</div>
               </Handle>
            ))}
         </Track>
      </StyledRanger>
   )
}

export const PriceRanger = (props) => {
   const rangerRef = React.useRef(null)

   const rangerInstance = useRanger({
      getRangerElement: () => rangerRef.current,
      // values: props.value ? [props.value] : [0],
      values: props.value,
      min: props.min ?? 0,
      max: props.max ?? 0,
      stepSize: 1,
      ticks: [props.min, props.max],
      onChange: (instance) => {
         props.onAfterChange?.(instance.sortedValues)
      },
   })

   return (
      <StyledRanger>
         <Track ref={rangerRef}>
            {/* {rangerInstance.getTicks().map(({ value, key, percentage }) => {
               return Object.keys(priceMarks).includes(value.toString()) ? (
                  <Tick key={key} percentage={percentage}>
                     <TickLabel>{priceMarks[value].label}</TickLabel>
                  </Tick>
               ) : null
            })} */}
            {rangerInstance.getTicks().map(({ value, key, percentage }) => {
               return (
                  <Tick key={key} percentage={percentage}>
                     <TickLabel>
                        {CommaPrice(value)}
                        {props.isNotPrice ? `` : `₮`}{' '}
                     </TickLabel>
                  </Tick>
               )
            })}

            {rangerInstance.getSteps().map(({ left, width }, i) => (
               <SegmentPrice key={i} index={i} left={left} width={width} />
            ))}

            {rangerInstance.handles().map(({ value, onKeyDownHandler, onMouseDownHandler, onTouchStart, isActive }, i) => {
               return (
                  <Handle
                     key={i}
                     onKeyDown={onKeyDownHandler}
                     onMouseDown={onMouseDownHandler}
                     onTouchStart={onTouchStart}
                     role="slider"
                     aria-valuemin={rangerInstance.options.min}
                     aria-valuemax={rangerInstance.options.max}
                     aria-valuenow={value}
                     left={rangerInstance.getPercentageForValue(value)}
                     active={isActive}
                  >
                     <div className="value_pop">
                        <span className="custom_label">{i === 0 ? `Доод ${props?.isNotPrice ? `үлдэгдэл` : `үнэ`} :` : `Дээд ${props?.isNotPrice ? `үлдэгдэл` : `үнэ`}`}</span>{' '}
                        {CommaPrice(value)}
                        {props.isNotPrice ? `` : `₮`}
                     </div>
                  </Handle>
               )
            })}
         </Track>
      </StyledRanger>
   )
}

const StyledRanger = styled.div``

export const Track = styled('div')`
   width: 100%;
   position: relative;
   user-select: none;
   height: 4px;
   background: #ddd;
   box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.6);
   border-radius: 20px;
`

export const Tick = styled('div')`
   position: absolute;
   top: 18px;
   left: ${(props) => `${props.percentage}%`};
   transform: translateX(-50%);
   :before {
      content: '';
      position: absolute;
      left: 50%;
      top: 0;
      background: ${(props) => props.theme.bgHover};
      height: 10px;
      width: 2px;
      transform: translate(-50%, -100%);
   }
`

export const TickLabel = styled('div')`
   position: absolute;
   font-size: ${(props) => props.theme.fs};
   font-weight: ${(props) => props.theme.fontSemiBold};
   color: ${(props) => props.theme.lightTextColor};
   top: 100%;
   transform: translate(-50%, 0.1rem);
   white-space: nowrap;
`

export const Segment = styled('div')`
   position: absolute;
   background: ${(props) => (props.index === 0 ? props.theme.mainColor : props.theme.sectionBorderColor)};
   left: ${(props) => `${props.left}%`};
   height: 100%;
   width: ${(props) => `${props.width}%`};
`

export const SegmentPrice = styled(Segment)`
   background: ${(props) => (props.index === 1 ? props.theme.mainColor : props.theme.sectionBorderColor)};
`

export const Handle = styled('button')`
    unset:all;
  position: absolute;
  left: ${(props) => `${props.left}%`};
  zIndex: isActive ? 1 : 0;
  appearance: none;
  background: ${(props) => props.theme.boxBackground};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 27px;
  height: 27px;
  border-radius: 100%;
  font-size: 12px;
  white-space: nowrap;
  border:3px solid ${(props) => props.theme.sectionBorderColor};
  padding:0px;
  transform:translate(-50%, -50%) scale(1);
    .value_pop{
        position:absolute;
        top:-100%;
        left:50%;
        padding:8px 10px;
        transform:translate(-50%, 0%) scale(0);
        background-color: #000624;
        color:#FFF;
        width:fit-content;
        border-radius:${(props) => props.theme.halfBorderRadius};
        transition:all 0.3s ease;
        font-size: ${(props) => props.theme.fs3};
        font-weight: ${(props) => props.theme.fontSemiBold};
        display:flex;
        flex-direction:column;
        .custom_label{
         font-size: 11px;
         border-bottom:1px solid rgba(255,255,255, 0.4);
         color:rgba(255,255,255, 0.6);
         padding-bottom:6px;
         margin-bottom:6px;
        }
    }
   
          &:hover{
            border:3px solid ${(props) => props.theme.mainColor};
            .value_pop{
                transform:translate(-50%, -44px) scale(1);
            }
          }
          ${(props) =>
             props.active
                ? `
          border:3px solid ${props.theme.mainColor};
        .value_pop{
         transform:translate(-50%, -50px) scale(1) !important;
        }

          `
                : ``}
`

// const custom_SLabel = styled.div`
//    color: ${(props) => (props.active ? `green` : props.theme.lightTextColor)};
//    font-weight: ${(props) => (props.active ? `${(props) => props.theme.fontBold}` : `normal`)};
// `;

// const priceMarks = {
//    0: { label: 0 },
//    200: { label: 2000 },
//    // 200: { label: <SLabel>200</SLabel> },
//    // 300: { label: <SLabel>300</SLabel> },
//    // 365: { label: <SLabel className="one_line">1-жил</SLabel> },
// }

const marks = {
   0: { label: 0 },
   14: { label: 14 },
   30: { label: 30 },
   60: { label: 60 },
   100: { label: 100 },
   200: { label: 200 },
   300: { label: 300 },
   365: { label: `1-жил` },
   // 100: { label: <SLabel>100</SLabel> },
}
