import React from 'react'
import * as XLSX from 'xlsx';

const Rack = ({ sheetName, data }) => {
    
    const jdata = XLSX.utils.sheet_to_json(data);
    console.log('Rack data:', jdata);
    return (
        <div className='flex flex-col w-full min-h-40 border-2 border-gray-600 rounded-lg p-2'>
            <p className='text-white text-center font-semibold text-sm mb-4 '>{sheetName}</p>
            
            <div className='mt-2 overflow-auto border rounded-lg border-gray-600'>
                <table className='w-full border-collapse border  border-gray-600'>
                    
                    <tbody>
                        {jdata && jdata.map((row, index) => (
                            <tr key={index} className={`${row['STATUS'] === "AMBER" ? 'bg-amber-700 font-bold' : `${row['STATUS'] === "OFF" ? 'bg-gray-700 font-bold' : ''}`} t`}>
                                <td className={`text-[0.6rem] font-bold border border-gray-600 p-2 pt-0.5 pb-0.5`}>{row['SL']}</td>
                                <td className='text-[0.6rem] border border-gray-600 p-2 pt-0.5 pb-0.5'>{row['SERVER NAME']}</td>
                                
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Rack