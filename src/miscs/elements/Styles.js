import styled from 'styled-components'

export const Button = styled.button`
    letter-spacing:0.15px;
    width: ${props=>props.full ?`100%`: props.width? `${props.width}px` : `100px`};
    padding: 11px 20px;
    font-weight:500;
    max-height:100%;
    cursor:pointer;
    background-color:${ props=> props.delete? `#f64d0a`:props.theme.mainColor};
    position:relative;
    transition:all 0.2s ease;
    color:white;
    border-radius: 8px;
    svg{
        font-size:20px;
    }
    &:hover{
      opacity:0.8;
    }
    &:after {
      content: "";
      display: block;
      position: absolute;
      border-radius: 8px;
      left: 0;
      top:0;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: all 0.4s;
      box-shadow: 0 0 4px 10px ${props => props.theme.mainColor};
    }
  &:active:after {
      box-shadow: 0 0 0 0 ${props => props.theme.mainColor};
      position: absolute;
      border-radius: 8px;
      left: 0;
      top:0;
      opacity: 0.5;
      transition: 0s;
  }
`

export const HeadTitle = styled.div`
  display: flex;
  margin-bottom: 30px;
  box-shadow: rgb(0 0 0 / 7%) 0px -1px 0px inset;
  display:flex;
  justify-content:space-between;
  align-items:center;
  .text{
    font-weight: 600;
    font-size: 15px;
    padding-bottom: 17px;
    position: relative;
    &:after {
        content: "";
        bottom: 0px;
        left: 0px;
        height: 2px;
        width: 100%;
        position: absolute;
        background-color: ${props=>props.theme.mainColor};
    }
  }
`

// const HeadHeight = 50

export const AppWrapperStyle = styled.div`
  display:flex;
  justify-content:center;
  background-color:#F9FBFD;
  .container_main{
      width:100%;
      max-width:1400px;
      padding:15px;
      max-height:100%;
      height:100vh;
      display:flex;
      flex-direction:column;
      gap:${props=>props.theme.LayoutGap}px;
      .main_parent{
        display:flex;
        gap:${props=>props.theme.LayoutGap}px;
        height:100%;
        max-height:100%;
        .main_sector{
            border-radius:8px;
            background-color:white;
            border: 1px solid ${props => props.theme.sectionBorderColor};
            padding:${props=>props.theme.mainPadding}px;
            width:calc(100% - ${props=>props.theme.leftMenuWidth}px);
            overflow-y:scroll;
            max-height:100%;
        }
      }
      
  }
`

export const InputStyle = styled.div`
width:100%;
  margin-bottom:20px;
  .label{
      color:${props=>props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
  }
  .ant-select{
    width: 100%;
  }
  .ant-input-number{
    width: 100%;
    .ant-input-number-handler-wrap{
      display: none;
    }
  }
  svg{
      margin-right:4px;
      color:${props=>props.theme.textColor};
  }
  .err_message{
    font-size:13px;
    color:#dc3c1e;
    text-align:right;
    padding-top:5px;
    height:12px;
  }
  .error_message{
    font-size:13px;
    color:#dc3c1e;
    text-align:right;
    padding-top:5px;
    height:12px;
  }
  .err_active{
    display:block !important;
  }
  .err_style{
    border:1px solid #dc3c1e !important;
    color:#dc3c1e;
    &:hover ~ .err_message{
        display:block !important;
    }
    svg{
        color:#dc3c1e;
    }
  }
`