import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import Ripple from './utils/Ripple';
import PropTypes from 'prop-types';

const Tabs = ({ items, activeKey, onChange, className, fill }) => {
   const [activeBorder, setActiveBorder] = useState({ width: 0, offsetleft: 0 });
   return (
      <StyledTabs className={className} fill={fill ? 'true' : null}>
         {items?.map((item, index) => {
            return <Tabitems currentTab={activeKey} items={item} key={index} onChange={onChange} setActiveBorder={setActiveBorder} />;
         })}
         <ActiveBorder {...activeBorder} fill={fill ? 'true' : null} className="active_line" />
      </StyledTabs>
   );
};

Tabs.propTypes = {
   activeKey: PropTypes.string,
   fill: PropTypes.bool,
   className: PropTypes.string,
};

export default Tabs;

const Tabitems = ({ items, currentTab, onChange, setActiveBorder }) => {
   const elementRef = useRef();

   useEffect(() => {
      if (currentTab === items.key) {
         const current = elementRef.current;
         setActiveBorder({ width: current.offsetWidth, offsetleft: current.offsetLeft });
      }
   }, [currentTab]);

   return (
      <button
         disabled={items.disabled}
         type="button"
         onClick={() => onChange(items.key)}
         className={`tab_item ${items.disabled ? `disabled` : ``} ${currentTab === items.key ? `active_tab` : `inactive`}`}
      >
         <div ref={elementRef} className="text_item">
            {/* {items.label} */}
            {items.icon}
            {items.label}
            {/* <div className='one_line'>{items.label}</div> */}
            <Ripple />
         </div>
      </button>
   );
};

const StyledTabs = styled.div`
   position: relative;
   display: flex;
   gap: ${(props) => (props.fill ? `0px` : `30px`)};
   margin-bottom: ${(props) => (props.fill ? `0px` : `20px`)};
   border-bottom: 1px solid ${(props) => props.theme.sectionBorderColor};
   max-width:100%;
   overflow-x:auto;
   .tab_item {
      all: unset;
      cursor: pointer;
      line-height: 46px;
      font-weight: ${(props) => props.theme.fontSemiBold};
      font-size: ${(props) => props.theme.fs2};
      color: ${(props) => props.theme.lightTextColor};
      user-select: none;
      display: flex;
      justify-content: center;
      flex-grow: ${(props) => (props.fill ? `1` : `0`)};
      border-radius: 6px 6px 0px 0px;
      .text_item {
         position: relative;
         overflow: hidden;
         padding: 0px 10px;
         display: flex;
         align-items: center;
         gap: 10px;
         
         white-space: nowrap;
         svg {
            font-size: 18px;
         }
      }
      &:hover {
         background-color: ${(props) => props.theme.inputBackground};
      }
   }
   .inactive {
      .text_item {
         svg {
            fill: ${(props) => props.theme.lightTextColor} !important;
            path {
               fill: ${(props) => props.theme.lightTextColor} !important;
            }
         }
      }
   }
   .active_tab {
      color: ${(props) => props.theme.mainColor};
   }
   .disabled {
      cursor:not-allowed;
      opacity: 0.6;
   }
`;

const ActiveBorder = styled.div`
   position: absolute;
   bottom: 0;
   height: ${(props) => (props.fill ? `3px` : `2px`)};
   background-color: ${(props) => props.theme.mainColor};
   width: ${(props) => props.width}px;
   left: ${(props) => props.offsetleft}px;
   transition: all 0.3s ease;
   border-radius: 3px 3px 0px 0px;
`;
