import styled from "styled-components";
import withProps from "../../utils/withProps";
import propData from "./props";
import React from "react";
import Wrapper from "../../utils/Wrapper";
import { exposeProps, spreadStyles } from "../../utils/helpers";
import useInternalState from "../../utils/internalState";
import useAggregations from "./useAggregations";


const Productfilters = (props) => {
    const { options } = props;
    const ref = React.useRef();
    const internalStates = useInternalState(props, ref);
    React.useEffect(() => {
        const eventReferences = exposeProps(props.dataObjects, ref.current);
        return () => {
            eventReferences.forEach((e) => {
                ref.current?.removeEventListener("getProps", e);
            });
        };
    }, [props.dataObjects]);
    const renderChildren = (props) => {
        return React.Children.map(props.children, (child) => {
            return React.cloneElement(child, {
                dataObjects: { ...props.dataObjects, },
                stateObjects: { ...props.stateObjects, ...internalStates },
            });
        });
    };
    const renderFilters = useAggregations(props, ref);
    return (
        <Wrapper target={ref} {...props}>
            {/* <MobileCategory scss={options.mobileNavScss} target={ref} /> */}
            <Container
                ref={ref}
                styles={props.style}
                scss={options.scss}
                {...props.builderHelpers}
                id={`${options.id?.value}`}
                className={`${options.classes?.value}`}
            >
                {renderFilters}
                {props.children ? renderChildren(props) : null}
            </Container>
        </Wrapper>
    );
};

export default withProps(Productfilters, propData);
export { propData };

const Container = styled(styled.div(({ styles }) => spreadStyles(styles)))`
    --main-color:#ed3336;
    max-width:300px;
    ${({ scss }) => scss?.value};
    @media only screen and (max-width: 768px) {
        // display: flex;
        position:fixed;
        top:0px;
        bottom:0px;
        left:0px;
        right:0px;
        z-index:9;
        max-width:unset;
        padding:0px;
        background:rgba(0,0,0,0.7);
    }
`;