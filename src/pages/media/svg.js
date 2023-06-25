import React from 'react'

const svgs = {
    add: (color, size) => <svg xmlns="http://www.w3.org/2000/svg" width={size ?? "1rem"} height={size ?? "1rem"} fill="none" viewBox="0 0 24 24"><path fill={color ?? `#000`} d="M24 13.604a.3.3 0 0 1-.3.3h-9.795V23.7a.3.3 0 0 1-.3.3h-3.21a.3.3 0 0 1-.3-.3v-9.795H.3a.3.3 0 0 1-.3-.3v-3.21a.3.3 0 0 1 .3-.3h9.795V.3a.3.3 0 0 1 .3-.3h3.21a.3.3 0 0 1 .3.3v9.795H23.7a.3.3 0 0 1 .3.3v3.21Z"></path></svg>,
    close: (color, size) => <svg stroke="currentColor" fill={color ?? `#000`} viewBox="0 0 1024 1024" width={size ?? "1rem"} height={size ?? "1rem"} xmlns="http://www.w3.org/2000/svg"><path fill={color ?? `#000`} d="M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L511.6 449.8 295.1 191.7c-3-3.6-7.5-5.7-12.3-5.7H203c-6.8 0-10.5 7.9-6.1 13.1L459.4 512 196.9 824.9A7.95 7.95 0 0 0 203 838h79.8c4.7 0 9.2-2.1 12.3-5.7l216.5-258.1 216.5 258.1c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z"></path></svg>,
    prev: (color, size) => <svg viewBox="64 64 896 896" focusable="false" data-icon="left" width={size ?? "1rem"} height={size ?? "1rem"} fill={color ?? `#000`} aria-hidden="true"><path fill={color ?? `#000`} d="M724 218.3V141c0-6.7-7.7-10.4-12.9-6.3L260.3 486.8a31.86 31.86 0 000 50.3l450.8 352.1c5.3 4.1 12.9.4 12.9-6.3v-77.3c0-4.9-2.3-9.6-6.1-12.6l-360-281 360-281.1c3.8-3 6.1-7.7 6.1-12.6z"></path></svg>,
    next: (color, size) => <svg viewBox="64 64 896 896" focusable="false" data-icon="right" width={size ?? "1rem"} height={size ?? "1rem"} fill={color ?? `#000`} aria-hidden="true"><path fill={color ?? `#000`} d="M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z"></path></svg>,
    folder: (color, size) => <svg stroke="currentColor" fill={color ?? `#000`} viewBox="0 0 1024 1024" width={size ?? "1rem"} height={size ?? "1rem"} xmlns="http://www.w3.org/2000/svg"><path fill={color ?? `#000`} d="M880 298.4H521L403.7 186.2a8.15 8.15 0 0 0-5.5-2.2H144c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V330.4c0-17.7-14.3-32-32-32z"></path></svg>,
    check: (color, size) => <svg stroke="currentColor" fill={color ?? `#000`} viewBox="0 0 16 16" width={size ?? "1rem"} height={size ?? "1rem"} xmlns="http://www.w3.org/2000/svg"><path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"></path></svg>,
    edit: (color, size) => <svg stroke="currentColor" fill={color ?? `#000`} viewBox="0 0 24 24" width={size ?? "1rem"} height={size ?? "1rem"} xmlns="http://www.w3.org/2000/svg"><path  fill={color ?? `#000`} d="M8.707 19.707 18 10.414 13.586 6l-9.293 9.293a1.003 1.003 0 0 0-.263.464L3 21l5.242-1.03c.176-.044.337-.135.465-.263zM21 7.414a2 2 0 0 0 0-2.828L19.414 3a2 2 0 0 0-2.828 0L15 4.586 19.414 9 21 7.414z"></path></svg>
}

const svg = ({ name, color, size }) => svgs[name](color, size)


export default svg
