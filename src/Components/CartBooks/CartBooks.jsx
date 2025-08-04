import { useEffect, useState } from "react";
import CartBook from "../CartBook/CartBook";

const CartBooks = () => {
    const [books , setBooks] = useState([]);
    useEffect(()=>{
        fetch("../../../public/Data/BooksData.json")
        .then(res => res.json())
        .then(data => setBooks(data))
    },[])
    return (
        <div className="mt-24 mb-32">
            <h3 className="text-[#131313] font-bold font-play text-[40px] text-center mb-9">Books</h3>
            <div className="grid grid-cols-3 gap-6">
                {
                    books.map(book => <CartBook book={book} key={book.id} />)
                }
            </div>
        </div>
    );
};

export default CartBooks;
