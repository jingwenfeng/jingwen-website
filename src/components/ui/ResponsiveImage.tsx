export function ResponsiveImage({src,alt}:{src:string;alt:string}) { return <img src={src} alt={alt} loading="lazy" decoding="async" />; }
