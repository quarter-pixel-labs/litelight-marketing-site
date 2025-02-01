import type React from "react"

interface ControlCenterIconProps {
  className?: string
  size?: number
}

const ControlCenterIcon: React.FC<ControlCenterIconProps> = ({ className, size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <g transform="translate(5.000000, 6.000000)">
          <rect stroke="currentColor" x="0.5" y="0.5" width="13" height="5" rx="2.5"></rect>
          <path
            d="M11,7 C12.6568542,7 14,8.34314575 14,10 C14,11.6568542 12.6568542,13 11,13 L3,13 C1.34314575,13 2.02906125e-16,11.6568542 0,10 C-2.02906125e-16,8.34314575 1.34314575,7 3,7 L11,7 Z M11.5,8.5 C10.6715729,8.5 10,9.17157288 10,10 C10,10.8284271 10.6715729,11.5 11.5,11.5 C12.3284271,11.5 13,10.8284271 13,10 C13,9.17157288 12.3284271,8.5 11.5,8.5 Z"
            fill="currentColor"
          ></path>
          <circle fill="currentColor" cx="3.5" cy="3" r="1.5"></circle>
        </g>
      </g>
    </svg>
  )
}

export default ControlCenterIcon

