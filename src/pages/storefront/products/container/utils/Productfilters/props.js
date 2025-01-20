import PropTypes from 'prop-types'

export default {
    style: {
        type: PropTypes.object,
        defaultValue: {
            desktop: {
                paddingTop: "15px",
                paddingBottom: "15px",
                paddingLeft: "15px",
                paddingRight: "15px",
                display: "flex",
                flexDirection: "column",
                flexWrap: "nowrap",
                boxSizing: "border-box",
                flex: "unset",
            },
            tablet: {},
            mobile: {}
        }
    },
    options: {
        type: PropTypes.object,
        defaultValue: {
            classes: {
                type: 'text',
                value: ''
            },
            scss: {
                type: 'style',
                value: ''
            },
            mobileNavScss: {
                type: 'style',
                value: ''
            },
            appearance: {
                type: 'object',
                active: false,
                value: {
                    
                }
            }
        }
    },
    name: {
        type: PropTypes.string,
        defaultValue: 'Productfilters'
    },
    appendable: {
        type: PropTypes.bool,
        defaultValue: true
    },
    accessible: {
        type: PropTypes.bool,
        defaultValue: true
    }
}