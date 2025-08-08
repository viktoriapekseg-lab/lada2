import * as React from 'react'
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{ variant?: 'default'|'secondary'|'destructive' }
export const Button = React.forwardRef<HTMLButtonElement,ButtonProps>(function Button({className,variant='default',...props},ref){ const v= variant==='secondary'?'btn btn-secondary': variant==='destructive'?'btn btn-danger':'btn'; return <button ref={ref} className={`${v} ${className||''}`} {...props}/>})
export default Button
