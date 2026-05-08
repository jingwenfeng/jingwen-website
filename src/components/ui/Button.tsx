import type { ReactNode } from 'react';
export function Button({children, className='btn btn-primary', href}:{children: ReactNode; className?: string; href: string}) { return <a className={className} href={href}>{children}</a>; }
