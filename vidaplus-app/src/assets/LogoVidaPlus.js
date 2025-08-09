import React from 'react';

const LogoVidaPlus = (props) => (
  <svg width="350" height="125" viewBox="0 0 360 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="titleDesc" {...props}>
    <title id="titleDesc">VidaPlus - logo</title>
    <desc>Logotipo VidaPlus com uma cruz azul e verde e um coração amarelo no centro, texto VidaPlus em cinza escuro.</desc>
    
    {/* Fundo transparente */}
    <rect width="100%" height="100%" fill="none" />

    {/* Cruz */}
    <rect x="6" y="18" width="28" height="54" rx="6" ry="6" fill="#2E8B57"/>
    <rect x="52" y="18" width="28" height="54" rx="6" ry="6" fill="#FFC107"/>
    <rect x="20" y="4" width="40" height="28" rx="6" ry="6" fill="#FFC107"/>
    <rect x="20" y="62" width="40" height="28" rx="6" ry="6" fill="#2E8B57"/>

    {/* Coração */}
    <g transform="translate(40,36) scale(0.7)">
      <path d="M24 4 C20 -2, 12 -2, 8 4 C2 12, 12 22, 24 30 C36 22, 46 12, 40 4 C36 -2, 28 -2, 24 4 Z" fill="#FFC107" />
    </g>

    {/* Texto */}
    <g transform="translate(100,60)">
      <text x="0" y="0" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="28" fill="#ffffffff">Vida</text>
      <text x="78" y="0" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="28" fill="#ffffffff">Plus</text>
    </g>
  </svg>
);

export default LogoVidaPlus;