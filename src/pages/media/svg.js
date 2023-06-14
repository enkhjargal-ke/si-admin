import React from 'react'

const svgs = {
    add: (color, size) => <svg xmlns="http://www.w3.org/2000/svg" width={size??"1rem"} height={size??"1rem"} fill="none" viewBox="0 0 24 24"><path fill={color??`#000`} d="M24 13.604a.3.3 0 0 1-.3.3h-9.795V23.7a.3.3 0 0 1-.3.3h-3.21a.3.3 0 0 1-.3-.3v-9.795H.3a.3.3 0 0 1-.3-.3v-3.21a.3.3 0 0 1 .3-.3h9.795V.3a.3.3 0 0 1 .3-.3h3.21a.3.3 0 0 1 .3.3v9.795H23.7a.3.3 0 0 1 .3.3v3.21Z"></path></svg>
}

const svg = ({name, color, size}) => svgs[name](color, size)


export default svg
