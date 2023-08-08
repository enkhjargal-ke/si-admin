import React, { Children, cloneElement, isValidElement } from 'react';
import PropTypes from "prop-types";
import './Animated.css';

const types = [ 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'zoomIn', 'zoomOut' ]

 export const QueueAnimate = ({ children, className, ...props }) => {
   const arrayChildren = Children.toArray(children);

   return (
      <div className={className}>
         {Children.map(arrayChildren, (child, index) => {
            if (isValidElement(child)) {
               let animprop = { animprop: 
                  { 
                     style: { '--order': index + 1, '--type':types.includes(props.type)?props.type:'fadeInUp' }, 
                     className: `${child.props.disable_anim ? `` : `animated_child`} ${child.props?.className??``}` 
                  }
               }

               if(typeof child.type === "string" || typeof child.type === "object"){ // all normal html tags & styled-components
                  animprop = { ...animprop.animprop }
               } // else function & class components

               return cloneElement(child, { ...child.props, ...animprop })
            }
         })}
      </div>
   );
};

QueueAnimate.propTypes = {
   type: PropTypes.oneOf(types)
};

// export default QueueAnimate;