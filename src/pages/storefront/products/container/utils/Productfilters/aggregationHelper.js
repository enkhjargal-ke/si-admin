import styled from "styled-components";
import React from "react";

export const Default = {
    Checked: (props) => (
        <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="black" />
            <path d="M17 8.5625L10.125 15.4375L7 12.3125" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    Unchecked: (props) => (
        <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="#232323" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    Chevron: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    Minus: (props) => (
        <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12H19" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    Plus: (props) => (
        <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 12H19" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
};

export const FilterContainer = styled.div`
    font-family: sans-serif;
    font-size: 14px;
    width:100%;
    font-weight:300;
    .category{
        a{
            color:inherit;
            text-decoration:none;
            .header{
                display:flex;
                align-items:center;
                padding:6px 0px;
                svg{
                    font-size:14px;
                    color:currentColor;
                    fill:currentColor;
                    margin-top:1px;
                    margin-right:4px;
                }
                .count{
                    margin-left:auto;
                }
            }
        }
        & > .child-wrap{
            display:none;
        }
        &[data-depth="1"]{
            padding-left:15px;
        }
        &[data-depth="2"]{
            padding-left:15px;
        }
        &[data-same="true"] {
            & > a {
                .header {
                    color: var(--main-color);
                    font-weight:bold;
                    svg{
                        transform:rotate(90deg);
                    }
                }
            }
            & > .child-wrap {
                display:block;
            }
        }
    }
    & > .property {
        margin:15px 0px;
        &:last-child{
            border-bottom:none;
        }
        & > .header {
            display: flex;
            justify-content: space-between;
            .caption {
                font-weight:normal;
                pointer-events:none;
            }
            .toggle {
                pointer-events:none;
                cursor: pointer;
                svg {
                    width: 20px;
                    height: 20px;
                    display: block;
                    pointer-events: none;
                }
                svg[open] {
                    display: none;
                }
            }
        }
        &[open] {
            & > .values {
                height: var(--val-height);
                opacity: 1;
                margin-top: 5px;
            }
            .toggle {
                svg {
                    display: none;
                }
                svg[open] {
                    display: block;
                }
            }
        }
        & > .values {
            overflow: hidden;
            height: 0px;
            opacity: 0;
            transition: all 0.3s, visibility 0s;
            & > .value {
                padding: 5px 0px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                & > .left {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 8px;
                    svg {
                        width: 20px;
                        height: 20px;
                        display: block;
                        opacity:0.7;
                    }
                    svg[open] {
                        display: none;
                    }
                    &[open] {
                        svg {
                            display: none;
                            opacity:1;
                        }
                        svg[open] {
                            display: block;
                        }
                    }
                }
            }
        }
    }
    .brand-container {
        display:none;
        padding:15px;
    }
    .mobile-close {
        display:none;
    }
    .mobile-filter-header{
        display:none;
    }
    @media only screen and (max-width: 768px) {
        max-height:80dvh;
        background:white;
        position:relative;
        box-sizing:border-box;
        overflow: scroll;
        font-size:0.8rem;
        border-bottom-left-radius:8px;
        border-bottom-right-radius:8px;
        .brand-container {
            display:block;
        }
        .mobile-filter-header {
            display:block;
            padding:8px;
            position:sticky;
            top:0px;
            background:white;
            box-shadow:0px 0px 6px 2px rgba(0,0,0,0.1);
            .header-caption {
                font-weight:bold;
                padding:8px 0px;
                font-size:1.2em;
            }
        }
        .mobile-close {
            display:flex;
            position:sticky;
            bottom:0px;
            color:white;
            font-weight:500;
            text-align:center;
            padding:12px;
            gap:12px;
            background:white;
            button {
                width:100%;
                border:none;
                outline:none;
                padding:8px;
                border-radius:8px;
                &.clear{

                }
                &.done{
                    background:var(--main-color, white);
                    color:white;
                }
            }
        }
        & > .category{
            display:none;
        }
        & > .property{
            padding:12px 12px;
            margin:0px;
            border-bottom:1px solid rgb(235, 235, 235);
            .values {
                display:flex;
                height: 0px !important;
                gap:8px;
                flex-wrap:wrap;
                .value {
                    background:rgb(246, 246, 246);
                    padding:8px;
                    border-radius:8px;
                    .left{
                        svg{
                            display:none !important;
                        }
                        .name {
                            white-space:nowrap;
                        }
                        &[open] {
                            .name{
                                color:var(--main-color, black);
                                font-weight:bold;
                            }
                        }
                    }
                    .right{
                        background:rgba(0,0,0,0.6);
                        width:15px;
                        height:15px;
                        text-align:center;
                        border-radius:100%;
                        color:white;
                        margin-left:8px;
                        font-size:0.8em;
                        line-height:15px;
                    }
                }
            }
            &[open] {
                .values {
                    height: auto !important;
                }
            }
        }
    }
    &[data-loading="true"] {
        .value .left,
        .value .right,
        .header .caption,
        .header .toggle,
        .header .count {
            & > * {
                opacity: 0;
            }
            position: relative;
            background: rgba(0, 0, 0, 0.1);
            overflow: hidden;
            color: transparent;
            border-radius: 8px;
            &:before {
                content: "";
                position: absolute;
                left: 0%;
                top: 0;
                height: 100%;
                width: 75px;
                background: linear-gradient(to right, rgba(0, 0, 0, 0.05) 25%, rgba(255, 255, 255, 0.04) 50%, rgba(0, 0, 0, 0.05) 100%);
                animation-name: gradient-animation;
                animation-duration: 2s;
                animation-iteration-count: infinite;
                animation-delay: ${Math.random() * 1}s;
                filter: blur(5px);
            }
        }
    }
    @keyframes gradient-animation {
        from {
            left: 0%;
        }
        to {
            left: 100%;
        }
    }
    @keyframes fade-in {
        0% {
            opacity: 0;
        }
        100% {
            opacity: 1;
        }
    }
`;
