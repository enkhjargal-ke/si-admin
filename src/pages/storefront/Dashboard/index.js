import React from 'react';
// import styled from 'styled-components';
import { Navigate } from 'react-router-dom';

// import { HeadTitle } from 'miscs/elements/Styles';
// import StatisticCard from '../components/StatisticCard';
// import UserCard from '../components/UserCard';
// import Chart from '../components/Chart';
// import SelectComponent from 'components/library/Select';

const Dashboard = () => {
    // const [isFileShow, setIsFileShow] = useState(false);
    return(
        <Navigate replace={true} to="webbuilder" />
    )

    // const data = {
    //     order: {
    //         total: "289",
    //         confirmed: "14",
    //         canceled: "16",
    //         expect: "258",
    //         leasing: "1"
    //     },
    //     users: {
    //         total: "200",
    //         active: "32",
    //         inactive: "168"
    //     },
    //     delivery: {
    //         delivered: "12",
    //         notdelivered: "20",
    //         canceled: "1"
    //     }
    // }

    // return (
    //     <Container>
    //         <div className='order-wrap'>
    //             <HeadTitle>
    //                 <div className='text'>{props.name}</div>
    //                 <SelectComponent
    //                     defaultValue="day"
    //                     style={{
    //                         width: 120
    //                     }}
    //                     // onChange={handleChange}
    //                     options={[
    //                         {
    //                             value: 'daiy',
    //                             label: 'Өдрөөр',
    //                         },
    //                         {
    //                             value: 'month',
    //                             label: 'Сараар',
    //                         },
    //                         {
    //                             value: 'year',
    //                             label: 'Жилээр',
    //                         }
    //                     ]}
    //                 />
    //             </HeadTitle>
    //             <div className='bottom'>
    //                 <StatisticCard card={data.order} />
    //             </div>
    //         </div>
    //         <div className="wrap_wrap">
    //             <div className="left">
    //                 <UserCard users={data.users} />
    //             </div>
    //             <div className="right">
    //                 <Chart chart={data.delivery} />
    //             </div>
    //         </div>
    //     </Container>
    // );
};

export default Dashboard;


// const Container = styled.div`
// display: flex;
// flex-direction: column;
// gap: 30px;
// .order-wrap{
//     width: 100%;
//     .top{
//         width: 100%;
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         margin-bottom: ${props => props.theme.mainPadding}px;
//         h3{
//             text-transform: uppercase;
//             font-size: ${props => props.theme.fs2};
//         }
//         .ant-select{
//             .ant-select-selector{
//                 border: none;
//                 &:focus{
//                     outline: none;
//                 }
//             }
//         }
//     }
// }
// .wrap_wrap{
//     display: flex;
//     width: 100%;
//     height: 100%;
//     .left{
//         width: 25%;
//         padding-right: ${props => props.theme.LayoutGap}px;
//     }
//     .right{
//         width: 75%;
//         height: initial;
//     }
// }
// `