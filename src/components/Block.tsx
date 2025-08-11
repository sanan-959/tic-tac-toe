import React from 'react'

interface BlockProps{
    value?: String | null
    onClick?: ()=> void
}

const Block: React.FC<BlockProps> = (props) =>{
    return (
        <div className='bg-red-100'>
            <div className='p-2'>
            <div className=' onClick flex items-center justify-center border-2 border-gray-300 bg-red-400 py-4 px-8 cursor-pointer rounded-lg text-3xl font-semibold '>{props.value}</div>
            </div>
        </div>
    );
}
    


export default Block;