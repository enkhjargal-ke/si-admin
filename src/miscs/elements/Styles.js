import styled from 'styled-components'

export const ButtonStyle = styled.button`
    letter-spacing:0.15px;
    width: ${props => props.full ? `100%` : props.width ? `${props.width}px` : `100px`};
    padding: 10px 20px;
    font-weight:500;
    max-height:100%;
    cursor:pointer;
    position:relative;
    transition:all 0.2s ease;
    text-transform: ${props => props.uppercase ? "uppercase" : ""};
    color: ${props => props.secondary ? props.theme.mainColor : props.theme.textColor};
    border-radius: ${props => props.theme.borderRadius};
    border: 1px solid ${props => props.theme.mainColor};
    background: ${props => props.secondary ? props.theme.boxBackground : props.theme.mainColor};
    font-size: ${props => props.theme.fs2};
    svg{
        font-size:20px;
    }
    &:hover{
      opacity:0.8;
      background-color: ${props => props.secondary ? props.theme.lightMainColor : props.theme.mainColor};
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
  // margin-bottom: 30px;
  // box-shadow: rgb(0 0 0 / 7%) 0px -1px 0px inset;
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:30px 0px;
  .ant-btn{
    display:flex;
    align-items:center;
    font-weight:500;
    .ant-btn-icon{
      font-size:20px;
      color:#fff;
    }
  }
  
  .btn_text{
    display:flex;
    font-weight:700;
    font-weight: 700;
    svg{
      font-size:20px;
    }
  }
  .text{
    position: relative;
    font-size: 2rem;
    font-size:32px;
    line-height: 1.25;
    color: ${props => props.theme.textColor};
    font-weight: 700;
    // &:after {
    //     content: "";
    //     bottom: 0px;
    //     left: 0px;
    //     height: 2px;
    //     width: 100%;
    //     position: absolute;
    //     background-color: ${props => props.theme.mainColor};
    // }
  }
`

// const HeadHeight = 50

export const AppWrapperStyle = styled.div`
  display:flex;
  justify-content:center;
  .container_main{
      width:100%;
      max-height:100%;
      height:100vh;
      display:flex;
      flex-direction:column;
      .main_parent{
        display:flex;
        height:100%;
        max-height:100%;
        .main_sector{
            padding:0px ${props=>props.child?`0`:props.theme.mainPadding}px;
            width:calc(100% - ${props => props.theme.leftMenuWidth}px);
            // overflow-y:scroll;
            max-height:100%;
            overflow-y: scroll;
            ::-webkit-scrollbar {
                display: none;
            }
        }
      }
  }
  .mode{
    position: fixed;
    bottom: 40px;
    right: 40px;
    box-shadow: 0px 5px 20px 0px rgba(0, 0, 0, 0.08);
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: ${props => props.theme.boxBackground};
    svg{
      width: 24px;
      height: 24px;
      color: ${props => props.theme.mainColor};
      stroke-width: 0.3;
    }
  }
`

export const ContentParent = styled.div`
  max-height:100%;
  overflow-y:scroll;
`

export const WrapperBox = styled.div`
  padding:40px 30px;
  box-shadow: rgba(33, 33, 52, 0.1) 0px 1px 4px;
  background: ${props => props.theme.boxBackground};
  border-radius: ${props => props.theme.borderRadius};
  overflow: hidden;
  border: 1px solid {props => props.theme.sectionBorderColor};
`

export const InputStyle = styled.div`
  width:100%;
  margin-bottom:15px;
  .label{
      color:${props => props.theme.textColor};
      font-weight:500;
      margin-bottom:8px;
      .req{
        color:red;
      }
  }
  input, .ant-input-affix-wrapper, .ant-input-number{
    border-radius: ${props => props.theme.borderRadius};
    background: ${props => props.theme.inputBackground};
    &:focus{
      background: none;
    }
    input{
      background: none;
      &:focus{
        background: none;
      }
    }
  }
  .ant-select{
    width: 100%;
  }
  .ant-input-number{
    width: 100%;
    .ant-input-number-input-wrap{
      padding: 0;
      input{
        padding: 0;
        height: auto;
      }
    }
    .ant-input-number-handler-wrap{
      display: none;
    }
  }
  svg{
      margin-right:4px;
      color:${props => props.theme.textColor};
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
  ${props=>props.custom?props.custom:``}

`