import React from 'react'
import styled from 'styled-components'
// import { useParams } from 'react-router-dom'
import { BiSearch } from "react-icons/bi"
// import { NameLetter } from "components/layouts/LeftMenu"
// import { useAuth } from 'contexts/useAuth'
import { IoNotificationsOutline } from "react-icons/io5"
// import { Link } from 'react-router-dom'

const TopNav = () => {
    //   let { storeid } = useParams();
    // const { user } = useAuth();

    return (
        <Container>
            <div className='logo_par'>
                {/* <img src={`/img/test/one.jpg`} alt='logo' /> */}
                <img src={`https://tse1.mm.bing.net/th?id=OIP.jsNn-cz17xZ4GW8u0MKEwwHaBj&pid=Api&P=0&h=180`} alt='logo' />
            </div>
            <div className='right_sector'>
                <div className='search_inp'>
                    <BiSearch />
                    <input className='search_imp' placeholder='Хайх...' />
                </div>
                <div className='profile_sector'>
                    <div className='noficiation'><IoNotificationsOutline /></div>
                    {/* <Link to="/profile">
                        <div className='profile'>
                            <NameLetter data={user} sm />
                            <div className='name'>{user?.username}</div>
                        </div>
                    </Link> */}
                </div>
            </div>

        </Container>
    )
}

export default TopNav


const Container = styled.div`
    display:flex;
    gap:15px;
    height:47px;
    background-color:#fff;
    border-radius:8px;
    border: 1px solid ${props => props.theme.sectionBorderColor};
    .logo_par{
        display:flex;
        align-items:center;
        justify-content:center;
        width:${props => props.theme.leftMenuWidth}px;
        img{
            width:70%;
            height:auto;
            max-height:100%;
            object-fit:cover;
            object-position:center;
        }
    }
    .right_sector{
        width:calc(100% - ${props => props.theme.leftMenuWidth}px - ${props => props.theme.LayoutGap}px);
        display:flex;
        padding:5px ${props => props.theme.mainPadding}px;
        align-items:center;
        justify-content:space-between;
        .profile_sector{
            display:flex;
            align-items:center;
            gap:20px;
            a{
                text-decoration: none;
                .profile{
                    display:flex;
                    align-items:center;
                    gap:10px;
                    .name{
                        color:${props => props.theme.textColor};
                    }
                }
            }
            .noficiation{
                svg{
                    cursor:pointer;
                    font-size:22px;
                    color:${props => props.theme.textColor};
                }
            }
        }
        .search_inp{
            display:flex;
            align-items:center;
            gap:5px;
            svg{
                font-size:22px;
                color:${props => props.theme.mainColor};
            }
            .search_imp{
                height:100%;
                padding: 5px 10px;
                border:1px solid rgba(0,0,0,0);
            }
        }
        
    }
  
`