import * as React from "react"

export function CartIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="#edeff1"
      {...props}
    >
      <g fill="#edeff1">
        <path d="M2.084 2.751a.75.75 0 01.956-.459l.302.106c.616.217 1.14.401 1.552.603.44.217.819.483 1.103.899.282.412.398.865.452 1.362.024.222.037.468.043.738h10.639c1.684 0 3.201 0 3.645.577.444.577.27 1.447-.076 3.186l-.5 2.425c-.315 1.528-.473 2.293-1.025 2.742-.551.45-1.332.45-2.893.45H10.98c-2.789 0-4.183 0-5.05-.914C5.063 13.552 5 12.582 5 9.64V7.038c0-.74 0-1.235-.041-1.615-.04-.363-.11-.545-.2-.677-.088-.129-.221-.25-.525-.398-.322-.158-.761-.314-1.429-.549l-.261-.091a.75.75 0 01-.459-.957zM7.5 18a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM16.5 18a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" />
      </g>
    </svg>
  )
}

export function ExitIcon(props) {
  return (
    <svg
      fill="#edeff1"
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M336 376V272H191a16 16 0 010-32h145V136a56.06 56.06 0 00-56-56H88a56.06 56.06 0 00-56 56v240a56.06 56.06 0 0056 56h192a56.06 56.06 0 0056-56zM425.37 272l-52.68 52.69a16 16 0 0022.62 22.62l80-80a16 16 0 000-22.62l-80-80a16 16 0 00-22.62 22.62L425.37 240H336v32z" />
    </svg>
  )
}

export function InventoryIcon(props) {
     return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#a)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1 0a1 1 0 011 1v7h3a1 1 0 01-1-1V5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h4a1 1 0 01-1-1V3a1 1 0 011-1h6a1 1 0 011 1v4a1 1 0 01-1 1h3V1a1 1 0 112 0v22a1 1 0 11-2 0v-1H2v1a1 1 0 11-2 0V1a1 1 0 011-1zm21 20h-3a1 1 0 001-1v-4a1 1 0 00-1-1h-5a1 1 0 00-1 1v4a1 1 0 001 1h-4a1 1 0 001-1v-6a1 1 0 00-1-1H5a1 1 0 00-1 1v6a1 1 0 001 1H2V10h20v10z"
          fill="#edeff1"
        />
      </g>
      <defs>
        <clipPath id="a">
          <path fill="#fff" d="M0 0H24V24H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function CategoryIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g fill="#edeff1">
        <path d="M18.67 2h-1.9c-2.18 0-3.33 1.15-3.33 3.33v1.9c0 2.18 1.15 3.33 3.33 3.33h1.9c2.18 0 3.33-1.15 3.33-3.33v-1.9C22 3.15 20.85 2 18.67 2zM7.24 13.43h-1.9C3.15 13.43 2 14.58 2 16.76v1.9C2 20.85 3.15 22 5.33 22h1.9c2.18 0 3.33-1.15 3.33-3.33v-1.9c.01-2.19-1.14-3.34-3.32-3.34zM6.29 10.58a4.29 4.29 0 100-8.58 4.29 4.29 0 000 8.58zM17.71 22.002a4.29 4.29 0 100-8.58 4.29 4.29 0 000 8.58z" />
      </g>
    </svg>
  )
}

export function CustomerIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="#edeff1"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  )
}

export function AddIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm.75-13a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z"
        fill="#edeff1"
      />
    </svg>
  )
}

export function DashBoardIcon(props) {
  return (
    <svg
      fill="#edeff1"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="icon glyph"
      {...props}
    >
      <path d="M14 10v12H4a2 2 0 01-2-2V10zM22 10v10a2 2 0 01-2 2h-4V10zM22 4v4H2V4a2 2 0 012-2h16a2 2 0 012 2z" />
    </svg>
  )
}


export function StaffIcon(props) {
  return (
    <svg
      fill="#edeff1"
      viewBox="0 0 36 36"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        className="clr-i-solid clr-i-solid-path-1"
        d="M12 16.14h-.87a8.67 8.67 0 00-6.43 2.52l-.24.28v8.28h4.08v-4.7l.55-.62.25-.29a11 11 0 014.71-2.86A6.59 6.59 0 0112 16.14z"
      />
      <path
        className="clr-i-solid clr-i-solid-path-2"
        d="M31.34 18.63a8.67 8.67 0 00-6.43-2.52 10.47 10.47 0 00-1.09.06 6.59 6.59 0 01-2 2.45 10.91 10.91 0 015 3l.25.28.54.62v4.71h3.94v-8.32z"
      />
      <path
        className="clr-i-solid clr-i-solid-path-3"
        d="M11.1 14.19h.31a6.45 6.45 0 013.11-6.29 4.09 4.09 0 10-3.42 6.33z"
      />
      <path
        className="clr-i-solid clr-i-solid-path-4"
        d="M24.43 13.44a6.54 6.54 0 010 .69 4.09 4.09 0 00.58.05h.19A4.09 4.09 0 1021.47 8a6.53 6.53 0 012.96 5.44z"
      />
      <circle
        className="clr-i-solid clr-i-solid-path-5"
        cx={17.87}
        cy={13.45}
        r={4.47}
      />
      <path
        className="clr-i-solid clr-i-solid-path-6"
        d="M18.11 20.3A9.69 9.69 0 0011 23l-.25.28v6.33a1.57 1.57 0 001.6 1.54h11.49a1.57 1.57 0 001.6-1.54V23.3l-.24-.3a9.58 9.58 0 00-7.09-2.7z"
      />
      <path fillOpacity={0} d="M0 0H36V36H0z" />
    </svg>
  )
}


export function SearchIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M11 6a5 5 0 015 5m.659 5.655L21 21m-2-10a8 8 0 11-16 0 8 8 0 0116 0z"
        stroke="#838ea2"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function VideoOffIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M11.65 6h1.15c1.12 0 1.68 0 2.108.218a2 2 0 01.874.874C16 7.52 16 8.08 16 9.2v.8l2.577-1.546c.793-.476 1.19-.714 1.516-.683a1 1 0 01.713.403c.194.264.194.727.194 1.652v4.348c0 .505 0 .872-.032 1.144M3 3l3 3m15 15l-5.018-5.018M6 6c-.988 0-1.506.013-1.908.218a2 2 0 00-.874.874C3 7.52 3 8.08 3 9.2v5.6c0 1.12 0 1.68.218 2.108a2 2 0 00.874.874C4.52 18 5.08 18 6.2 18h6.6c1.12 0 1.68 0 2.108-.218a2 2 0 00.874-.874c.123-.241.177-.524.2-.926M6 6l9.982 9.982"
        stroke="#405674"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function TrashIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="#000"
      {...props}
    >
      <path
        d="M18 6l-.8 12.013c-.071 1.052-.106 1.578-.333 1.977a2 2 0 01-.866.81c-.413.2-.94.2-1.995.2H9.994c-1.055 0-1.582 0-1.995-.2a2 2 0 01-.866-.81c-.227-.399-.262-.925-.332-1.977L6 6M4 6h16m-4 0l-.27-.812c-.263-.787-.394-1.18-.637-1.471a2 2 0 00-.803-.578C13.938 3 13.524 3 12.694 3h-1.388c-.829 0-1.244 0-1.596.139a2 2 0 00-.803.578c-.243.29-.374.684-.636 1.471L8 6m6 4v7m-4-7v7"
        stroke="#404e6a"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}