// import React, { useRef } from 'react';
// import styled from 'styled-components';

// const TestDrag = () => {
//    const parentRef = useRef(null);

//    //    console.log(parentRef?.current?.getBoundingClientRect());

//    const clickhandle = (MouseEvent) => {
//       console.log(MouseEvent.clientX, '-MouseEvent.clientX');
//       console.log(MouseEvent.clientY, '-MouseEvent.clientX');
//       console.log(parentRef?.current?.getBoundingClientRect());
//       console.log(parentRef?.current?.offsetTop, 'offsetTop');
//       console.log(parentRef?.current?.offsetLeft, 'offsetLeft');
//       //  parentRef?.current?.getBoundingClientRect().width = 500
//    };
//    //    bottom: 319.59375;
//    //    top: 169.59375;
//    //    height: 150;
//    //    left: 615;
//    //    right: 765;
//    //    width: 150;
//    //    x: 615;
//    //    y: 169.59375;
//    return (
//       <StyledDrag>
//          <div className="dragsection">
//             <h1 onClick={clickhandle}>drag</h1>
//             <div ref={parentRef} className="box">
//                parent section
//             </div>
//             <div className="condition">
//                <div className="box">parent section</div>
//                <div className="box">parent section</div>
//             </div>
//          </div>
//       </StyledDrag>
//    );
// };

// export default TestDrag;

// const StyledDrag = styled.div`
//    .dragsection {
//       padding-top: 100px;
//       padding-left: 100px;
//       .box {
//          width: 150px;
//          height: 150px;
//          border: 1px solid ${(props) => props.theme.mainColor};
//          margin-bottom: 150px;
//       }
//       .condition {
//          display: flex;
//          gap: 150px;
//       }
//    }
// `;
