import React from 'react';
import { PiMagicWand } from 'react-icons/pi';
import { FloatButton } from 'antd';
import { SlSizeActual } from 'react-icons/sl';
import { FaRegFaceSmileBeam } from 'react-icons/fa6';
import { TbMoon } from 'react-icons/tb';

const Theme = {
   dark: {
      tooltip: 'Шөнийн горим',
      Icon: <TbMoon />,
      orNot: 'light',
   },
   happy: {
      tooltip: 'Жаргалтай горим',
      Icon: <FaRegFaceSmileBeam />,
      orNot: 'false',
   },
   compact: {
      tooltip: 'Жижиг горим',
      Icon: <SlSizeActual />,
      orNot: 'false',
   },
};

export const ThemeFloatButtons = ({ state, setState }) => {
   const themeHandle = (value, type, orNot) => {
      localStorage.setItem(type, value ? type : orNot);
      setState((prev) => ({ ...prev, [type]: value }));
   };

   return (
      <FloatButton.Group trigger="click" style={{ right: 24 }} icon={<PiMagicWand />}>
         {Object.keys(Theme).map((el, ind) => {
            return (
               <FloatButton
                  key={ind}
                  tooltip={Theme[el].tooltip}
                  type={state[el] ? `primary` : `default`}
                  onClick={() => themeHandle(!state[el], el, Theme[el].orNot)}
                  icon={Theme[el].Icon}
               />
            );
         })}
      </FloatButton.Group>
   );
};

const createHolder = (node) => {
    const { borderWidth } = getComputedStyle(node);
    const borderWidthNum = parseInt(borderWidth, 10);
    const div = document.createElement('div');
    div.style.position = 'absolute';
    div.style.inset = `-${borderWidthNum}px`;
    div.style.borderRadius = 'inherit';
    div.style.background = 'transparent';
    div.style.zIndex = '999';
    div.style.pointerEvents = 'none';
    div.style.overflow = 'hidden';
    node.appendChild(div);
    return div;
 };
 const createDot = (holder, color, left, top, size = 0) => {
    const dot = document.createElement('div');
    dot.style.position = 'absolute';
    dot.style.left = `${left}px`;
    dot.style.top = `${top}px`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.borderRadius = '50%';
    dot.style.background = color;
    dot.style.transform = 'translate(-50%, -50%)';
    dot.style.transition = `all 1s ease-out`;
    holder.appendChild(dot);
    return dot;
 };
 
 // Inset Effect
export const showInsetEffect = (node, { event, component }) => {
    if (component !== 'Button') {
       return;
    }
    const holder = createHolder(node);
    const rect = holder.getBoundingClientRect();
    const left = event.clientX - rect.left;
    const top = event.clientY - rect.top;
    const dot = createDot(holder, 'rgba(255, 255, 255, 0.65)', left, top);
 
    // Motion
    requestAnimationFrame(() => {
       dot.ontransitionend = () => {
          holder.parentElement?.removeChild(holder);
       };
       dot.style.width = '200px';
       dot.style.height = '200px';
       dot.style.opacity = '0';
    });
 };
 