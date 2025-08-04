import { useEffect, useState } from 'react';
import { getItemLS } from '../../lsctl/LsCtl';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
const PagesToRead = () => {
    const [books , setBooks] = useState([])
    const ids = getItemLS();
    useEffect(()=>{
        fetch("../../../public/Data/BooksData.json")
        .then(res => res.json())
        .then(data => setBooks(data))
    },[])
    const booksObjs = books.filter(book => ids.includes(book.id))
    const ChartData = booksObjs.map(bookObj => ({
        name: bookObj.bookName,
        pages: bookObj.totalPages
    }));


    return (
        <div className='mt-20 flex justify-center items-center'>
            <BarChart width={800} height={400} data={ChartData}>
                <XAxis dataKey="name" stroke="#8884d8" />
                <YAxis />
                <Tooltip />
                <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                <Bar dataKey="pages" fill="#8884d8" barSize={30} />
            </BarChart>
        </div>
    );
};

export default PagesToRead;