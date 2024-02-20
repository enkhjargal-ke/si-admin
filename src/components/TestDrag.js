import React, { useRef } from 'react';
import styled from 'styled-components';
import Xarrow from 'react-xarrows';
// import { ChevronDownArrow } from './custom/assets/svgs';

const boxStyle = { border: 'grey solid 2px', borderRadius: '10px', padding: '5px' };

const TestDrag = () => {
   const parentRef = useRef(null);
   const box1Ref = useRef(null);

   //    console.log(parentRef?.current?.getBoundingClientRect());

   const clickhandle = (MouseEvent) => {
      console.log(MouseEvent.clientX, '-MouseEvent.clientX');
      console.log(MouseEvent.clientY, '-MouseEvent.clientX');
      console.log(parentRef?.current?.getBoundingClientRect());
      console.log(parentRef?.current?.offsetTop, 'offsetTop');
      console.log(parentRef?.current?.offsetLeft, 'offsetLeft');
      //  parentRef?.current?.getBoundingClientRect().width = 500
   };
   //    bottom: 319.59375;
   //    top: 169.59375;
   //    height: 150;
   //    left: 615;
   //    right: 765;
   //    width: 150;
   //    x: 615;
   //    y: 169.59375;
   React.useEffect(() => {
      const h1 = document.querySelector('#h1');
      const h2 = document.querySelector('#h2');
      const line = document.querySelector('#line');
      line.innerHTML = `<line x1=${h1.offsetLeft + h1.offsetWidth} y1=${h1.offsetTop + h1.offsetHeight} x2=${
         h2.offsetLeft + h2.offsetWidth / 2
      } y2=${h2.offsetTop + h2.offsetHeight / 2}
      stroke-linejoin="round"
      />`;
   }, []);
   //    React.useEffect(() => {
   //       document.addEventListener('mouseup', (e) => {
   //          const h1 = document.querySelector('#h1');
   //          const h2 = document.querySelector('#h2');
   //          const line = document.querySelector('#line');
   //          line.innerHTML = `<line x1=${h1.offsetLeft + h1.offsetWidth} y1=${h1.offsetTop + h1.offsetHeight} x2=${e.clientX} y2=${
   //             e.clientY
   //          } />`;
   //       });
   //    }, []);

   const hello = (event) => {
      // const { target } = event;
      // console.log(event, 'event===>');
      // console.log(target, '--->target');
      const h2 = document.querySelector('#h2');
      const h1 = document.querySelector('#h1');
      const line = document.querySelector('#line');
      line.innerHTML = `<line x1=${h1.offsetLeft + h1.offsetWidth} y1=${h1.offsetTop + h1.offsetHeight} x2=${event.clientX} y2=${
         event.clientY - h2.offsetHeight
      }
      marker-end="url(/loading.svg)"
      />`;
   };
   const hello2 = (event) => {
      // console.log("hello2")
      // const { target } = event;
      const h2 = document.querySelector('#h2');
      const h1 = document.querySelector('#h1');
      const line = document.querySelector('#line');
      line.innerHTML = `<line x1=${h1.offsetLeft + h1.offsetWidth} y1=${h1.offsetTop + h1.offsetHeight} x2=${event.clientX} y2=${
         event.clientY - h2.offsetHeight
      }
      marker-end="url(/loading.svg)"
      />`;
   };
   const drop = (event) => {
      console.log(event, 'evebt');
      const { target } = event;
      console.log(event, 'event===>');
      console.log(target, '--->target');
      const h1 = document.querySelector('#h1');
      const h2 = document.querySelector('#h2');
      const line = document.querySelector('#line');
      line.innerHTML = `<line x1=${h1.offsetLeft + h1.offsetWidth} y1=${h1.offsetTop + h1.offsetHeight} x2=${event.clientX} y2=${
         event.clientY - h2.offsetHeight
      }
      markerEnd="url(#arrow)"
      />`;
   };

   return (
      <StyledDrag>
         <div id="h1">here</div>
         <div
            draggable={true}
            onDragStart={hello}
            onDrag={hello2}
            onDragOver={(e) => e.preventDefault()}
            onDragEnd={drop}
            onDrop={drop}
            id="h2"
         />

         <svg id="line" height="200px" width="200px">
            {/* <defs>
               <marker id="arrow" markerWidth="10" markerHeight="10" refX="0" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0, 0 L0, 6 L9, 3 z" fill="yellow" />
               </marker>
            </defs> */}

            <defs>
               <marker id="arrow" orient="auto" markerWidth="2" markerHeight="4" refX="0.1" refY="2">
                  <path d="M0,0 V4 L2,2 Z" fill="red" />
               </marker>
            </defs>
            {/* <line x1="150" y1="50" x2="450" y2="50" stroke="#000" strokeWidth="5" markerEnd="url(#arrow)" /> */}
         </svg>

         {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -100 200 200">
            <defs>
               <marker id="head" orient="auto" markerWidth="2" markerHeight="4" refX="0.1" refY="2">
                  <path d="M0,0 V4 L2,2 Z" fill="red" />
               </marker>
            </defs>

            <path id="arrow-line" markerEnd="url(#head)" strokeWidth="5" fill="none" stroke="black" d="M0,0 C45,45 45,-45 90,0" />
         </svg> */}

         {/* <line x1="10" y1="10" x2="90" y2="90" stroke="black" markerEnd="url(#arrow)" /> */}
         {/* <ChevronDownArrow /> */}

         {/* <div className="dragsection">
            <h1 onClick={clickhandle}>drag</h1>
            <div ref={parentRef} className="box">
               parent section
            </div>
            <div className="condition">
               <div className="box">parent section</div>
               <div className="box">parent section</div>
            </div>
         </div>


         <div className='draggable'>
            <div ref={box1Ref} style={boxStyle}>hey</div>
            <p id="elem2" style={boxStyle}>hey2</p>
            <Xarrow
                start={box1Ref} //can be react ref
                end="elem2" //or an id
            />
        </div> */}
      </StyledDrag>
   );
};

export default TestDrag;

const StyledDrag = styled.div`
   margin-top: 100px;
   #line {
      transition: all 0.3s ease;
      overflow: visible;
      position: absolute;
      stroke: red;
      stroke-width: 4px;
      inset: 0;
   }
   #h1 {
      background: blue;
      margin-bottom: 100px;
      margin-left: 500px;
   }
   #h2 {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: pink;
   }
   .draggable {
      height: 100vh;
      #elem2 {
         margin-top: 100px;
      }
   }
   .dragsection {
      padding-top: 100px;
      padding-left: 100px;
      .box {
         width: 150px;
         height: 150px;
         border: 1px solid ${(props) => props.theme.mainColor};
         margin-bottom: 150px;
      }
      .condition {
         display: flex;
         gap: 150px;
      }
   }
`;
