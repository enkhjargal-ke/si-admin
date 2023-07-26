import styled from 'styled-components';
import React, { useEffect, useRef, useState } from 'react';

// const Animated = React.forwardRef(function Search(props, ref) {
//    //    const refs = useRef();

//    useEffect(() => {
//       if (ref?.current) {
//          for (let i = 0; i < ref.current.children.length; i++) {
//             let item = ref.current.children[i];
//             console.log(item);
//             item.className += ' children_items';
//             item.style.transform = 'scale(0.7)';
//             item.style.opacity = '0';
//             setTimeout(() => {
//                item.style.transform = 'scale(1)';
//                item.style.opacity = '1';
//             }, (i + 1) * 100);
//          }
//       }
//    }, [ref?.current]);

//    console.log(ref)

//    return (
//       <Contianer ref={ref} className={props.className}>
//          {props?.children}
//       </Contianer>
//    );
// });

const Animated = ({ children, className, finish }) => {
   const refs = useRef();

   

   useEffect(() => {
      if(!finish){
         for (let i = 0; i < refs.current.children?.length; i++) {
            let item = refs.current.children[i];
            item.className += ' children_items';
            item.style.transition = 'all 0.3s ease;';
            item.style.transform = 'scale(0.7)';
            item.style.opacity = '0';
            setTimeout(() => {
               item.style.transition = 'all 0.3s ease;';
               item.style.transform = 'scale(1.2)';
               item.style.opacity = '1';
            }, (i + 1) * 100);
         }
      }
   }, [finish]);

   const iLikeBlueStyles = { color: "red", backgroundColor:'red' };

   

   // const clones = React.Children.map(children, child => {
   //    return React.cloneElement(child, { style});
   // });

   if(finish) return

   return (
      <Contianer ref={refs} className={className}>
         {children}
         {/* {children} */}
         {/* <div></div> {children ?? ``} */}
         {/* {clones} */}

         {/* {React.Children.map(children, child => {
            return React.cloneElement(child, {
               // onClick: onImgClick,
               style: { backgroundColor:`red`, opacity:0 },
               className:"heeeey111"
            });
         })} */}
      </Contianer>
   );
};

export default Animated;

const Contianer = styled.div`
   .children_items {
      transition: all 0.3s ease;
   }
`;
