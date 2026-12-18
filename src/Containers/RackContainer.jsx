import React, { useEffect, useState } from 'react'
import * as XLSX from 'xlsx';
import Rack from '../Components/Rack';
const RackContainer = ({ts}) => {
    const [excelData, setExcelData] = useState(null);
    let sheetNames = []

    useEffect(() => {
    const fetchExcel = async () => {
      try {
        // Assuming 'data.xlsx' is in your public folder
        const response = await fetch('/Data_Center.xlsx');
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        workbook.SheetNames.forEach(sheetName => {
            sheetNames.push(sheetName);
        });
        // const worksheet = workbook.Sheets[sheetName];
        // const data = XLSX.utils.sheet_to_json(worksheet);
        // setExcelData(data);
        setExcelData(workbook);
       
      } catch (error) {
        console.error('Error fetching or parsing Excel file:', error);
      }
    };
    fetchExcel();
    console.log("excel data:", sheetNames);
    
  }, []); 
  const totalServers = excelData ? excelData.SheetNames.reduce((total, sheetName) => {
    const worksheet = excelData.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    return total + data.length;
  }, 0) : 0;
  return (
    <section className={`mt-2 flex flex-col w-full h-full`}>
        <div className={`mt-2 flex flex-row gap-4 items-center`}>
            <p className='p-1 pr-3 text-white text-md font-semibold mb-4  border-purple-600 '>OWDC Rack Details</p>
            <p className='text-purple-400 text-sm font-semibold mb-4'>Total Racks: {excelData ? excelData.SheetNames.length : 0}</p>
            <p className='text-purple-400 text-sm font-semibold mb-4'>Total Servers: {totalServers}</p>
            <div className='p-1 pr-3 ml-auto flex flex-row gap-2 items-center'>

            <div className='flex flex-row gap-2 items-center'>
                <span className='h-2 w-2 bg-gray-700 rounded-full'></span>
                <p className='text-gray-700 text-sm font-bold mb-4'>OFF</p>
            </div>
            <div className='flex flex-row gap-2 items-center'>
                <span className='h-2 w-2 bg-amber-700 rounded-full'></span>
                <p className='text-amber-700 text-sm font-bold mb-4'>AMBER</p>
            </div>
            </div>
          
        </div>
        
{
    excelData && (
        <div className={`mt-2 grid gap-4 ${ts ? 'grid-cols-4' : 'grid-cols-6'} w-full`}>
            {
                excelData.SheetNames.map((sheetName, index) => (
                    <Rack key={index} sheetName={sheetName} data={excelData.Sheets[sheetName]}/>
                ))
            }
        </div>
    )
}
    </section>
    )
}

export default RackContainer