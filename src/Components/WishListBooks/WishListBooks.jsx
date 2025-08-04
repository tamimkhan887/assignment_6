import { useLoaderData } from "react-router";
import { getItemLSWish } from "../../lsctl/LsCtlWish";
import WishListBook from "../WishListBook/WishListBook";

const WishListBooks = () => {
    const datas = useLoaderData();
    const ids = getItemLSWish()
    const books = datas.filter(book => ids.includes(book.id))
    return (
        <div className="mt-8">
            <div className="flex flex-col gap-6 mb-40">
                {
                    books.map(book => <WishListBook book={book} key={book.id}></WishListBook>)
                }
            </div>
        </div>
    );
};

export default WishListBooks;