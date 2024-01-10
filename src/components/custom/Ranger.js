import React from 'react';
import { useRanger } from '@tanstack/react-ranger';
import styled from 'styled-components';

const Ranger = (props) => {
   const rangerRef = React.useRef(null);
   //    const [values, setValues] = React.useState(30);

   //    React.useMemo(() => {
   //       props.onAfterChange?.(values);
   //    }, [values]);

   const rangerInstance = useRanger({
      getRangerElement: () => rangerRef.current,
      values: props.value ? [props.value] : [30],
      min: 0,
      max: 365,
      stepSize: 1,
      onChange: (instance) => {
         props.onAfterChange?.(instance.sortedValues?.at(0) ?? 0);
         //  setValues(instance.sortedValues?.at(0) ?? 0);
      },
   });

   return (
      <StyledRanger>
         <Track ref={rangerRef}>
            {rangerInstance.getTicks().map(({ value, key, percentage }) => {
               return Object.keys(marks).includes(value.toString()) ? (
                  <Tick key={key} percentage={percentage}>
                     <TickLabel>{marks[value].label}</TickLabel>
                  </Tick>
               ) : null;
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
   );
};

export default Ranger;

const StyledRanger = styled.div``;

export const Track = styled('div')`
   width: 100%;
   position: relative;
   user-select: none;
   height: 4px;
   background: #ddd;
   box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.6);
   border-radius: 20px;
`;

export const Tick = styled('div')`
   position: absolute;
   top: 10px;
   left: ${(props) => `${props.percentage}%`};
   transform: translateX(-50%);
   :before {
      content: '';
      position: absolute;
      left: 50%;
      top: 0;
      background: rgba(0, 0, 0, 0.2);
      height: 7px;
      width: 2px;
      transform: translate(-50%, -100%);
   }
`;

export const TickLabel = styled('div')`
   position: absolute;
   font-size: ${(props) => props.theme.fs};
   font-weight: ${(props) => props.theme.fontSemiBold};
   color: rgba(0, 0, 0, 0.5);
   top: 100%;
   transform: translate(-50%, 1.2rem);
   white-space: nowrap;
`;

export const Segment = styled('div')`
   position: absolute;
   background: ${(props) => (props.index === 0 ? props.theme.mainColor : props.theme.sectionBorderColor)};
   left: ${(props) => `${props.left}%`};
   height: 100%;
   width: ${(props) => `${props.width}%`};
`;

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
        transform:translate(-50%, 0%) scale(0);
        background-color: #000624;
        color:#FFF;
        width:36px;
        height:36px;
        border-radius:${(props) => props.theme.halfBorderRadius};
        display:grid;
        place-items:center;
        transition:all 0.3s ease;
        font-size: ${(props) => props.theme.fs2};
        font-weight: ${(props) => props.theme.fontSemiBold};
    }
   
          &:hover{
            border:3px solid ${(props) => props.theme.mainColor};
            .value_pop{
                transform:translate(-50%, -20px) scale(1);
            }
          }
          ${(props) =>
             props.active
                ? `
          border:3px solid ${props.theme.mainColor};
        .value_pop{
         width:40px;
         height:40px;
         transform:translate(-50%, -28px) scale(1) !important;
        }
          `
                : ``}
`;

// const SLabel = styled.div`
//    color: ${(props) => (props.active ? `green` : props.theme.lightTextColor)};
//    font-weight: ${(props) => (props.active ? `${(props) => props.theme.fontBold}` : `normal`)};
// `;

// const marks = {
//    14: { label: <SLabel>14</SLabel> },
//    // 100: { label: <SLabel>100</SLabel> },
//    200: { label: <SLabel>200</SLabel> },
//    300: { label: <SLabel>300</SLabel> },
//    365: { label: <SLabel className="one_line">1-жил</SLabel> },
// };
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
};
