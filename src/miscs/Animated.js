import styled, { keyframes } from 'styled-components';
import React, { useEffect, useState } from 'react';
import { Children, cloneElement } from 'react';

const Animated = ({ children, className }) => {
   const arrayChildren = Children.toArray(children);

   return (
      <div className={className}>
         {Children.map(arrayChildren, (child, index) => {
            return (<RenderChild Child={cloneElement(child,{ className:"ddd" })} index={index} />);
         })}
      </div>
   );
};

export default Animated;

const RenderChild = ({ Child, index }) => {
   const [render, setRender] = useState(false);

   useEffect(() => {
      setTimeout(() => {
         setRender(true)
      }, (index + 1) * 80);
   }, []);
   if(render) return <ItemChild index={index}>{Child}</ItemChild> 
};

const animate = keyframes`
    0% { transform:translateX(-100px); opacity:0;  }
    25%, 100% { transform:translateX(0px); opacity:1; }
`

const ItemChild = styled.div`
   // animation: ${animate} 0.3s ease;
   animation: ${animate} calc(${(props) => (props.index === 0 ? 1 : props.index ? props.index + 1 : 1)} * 800ms) ease;
`;