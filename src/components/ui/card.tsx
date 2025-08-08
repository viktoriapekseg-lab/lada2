import * as React from 'react'
export const Card:React.FC<React.HTMLAttributes<HTMLDivElement>>=({className,...p})=> <div className={`card ${className||''}`} {...p}/>
export const CardHeader:React.FC<React.HTMLAttributes<HTMLDivElement>>=({className,...p})=> <div className={`card-header ${className||''}`} {...p}/>
export const CardContent:React.FC<React.HTMLAttributes<HTMLDivElement>>=({className,...p})=> <div className={`card-content ${className||''}`} {...p}/>
export const CardTitle:React.FC<React.HTMLAttributes<HTMLDivElement>>=({className,...p})=> <div className={`card-title ${className||''}`} {...p}/>
