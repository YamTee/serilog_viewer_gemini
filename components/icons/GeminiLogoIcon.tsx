import React from 'react';

const GeminiLogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M12 17.75C12.41 17.75 12.75 17.41 12.75 17V12.5H17.25C17.66 12.5 18 12.16 18 11.75C18 11.34 17.66 11 17.25 11H12.75V6.5C12.75 6.09 12.41 5.75 12 5.75C11.59 5.75 11.25 6.09 11.25 6.5V11H6.75C6.34 11 6 11.34 6 11.75C6 12.16 6.34 12.5 6.75 12.5H11.25V17C11.25 17.41 11.59 17.75 12 17.75Z" fill="currentColor"/>
        <path d="M17.75 6.25C17.75 6.66 17.41 7 17 7H13.75C13.34 7 13 6.66 13 6.25C13 5.84 13.34 5.5 13.75 5.5H17C17.41 5.5 17.75 5.84 17.75 6.25Z" fill="currentColor"/>
    </svg>
);

export default GeminiLogoIcon;