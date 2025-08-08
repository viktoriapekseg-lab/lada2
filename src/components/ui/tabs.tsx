import * as React from 'react'
const Ctx = React.createContext<{value:string,setValue:(v:string)=>void}|null>(null)
export const Tabs:React.FC<{defaultValue:string,children:React.ReactNode}> = ({defaultValue,children})=>{ const [value,setValue]=React.useState(defaultValue); return <Ctx.Provider value={{value,setValue}}>{children}</Ctx.Provider> }
export const TabsList:React.FC<React.HTMLAttributes<HTMLDivElement>>=(p)=> <div className='inline-grid grid-flow-col gap-2 bg-gray-100 rounded-md p-1' {...p}/>
export const TabsTrigger:React.FC<{value:string,children:React.ReactNode}> = ({value,children})=>{ const ctx=React.useContext(Ctx)!; return <button className={`px-3 py-1 text-sm rounded-md ${ctx.value===value?'bg-white shadow':''}`} onClick={()=>ctx.setValue(value)}>{children}</button> }
export const TabsContent:React.FC<{value:string,children:React.ReactNode}> = ({value,children})=>{ const ctx=React.useContext(Ctx)!; if(ctx.value!==value) return null; return <div>{children}</div> }
