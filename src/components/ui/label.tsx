import * as React from 'react'
export const Label: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>>=({className,...props})=> <label className={`label ${className||''}`} {...props}/>
export default Label
