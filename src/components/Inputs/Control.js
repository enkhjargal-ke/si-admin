import React from "react"
import { Controller } from 'react-hook-form';

const ContentParentComp = React.forwardRef(function Search(props, ref) {
    return (
        <Controller {...props} ref={ref} />
    )
});

export default ContentParentComp