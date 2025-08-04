import { useLoaderData, useParams } from "react-router";
import Tag from "../Tag/Tag";
 import { ToastContainer, toast } from 'react-toastify';
import { useState } from "react";
import { setItemLs } from "../../lsctl/LsCtl";
import { rmvWishList, setItemLsWish } from "../../lsctl/LsCtlWish";
const SingleBook = () => {
    const idStr = useParams();
    const id = parseInt(idStr.BookID);
    const data = useLoaderData();
    const book = data.find(dat => dat.id === id);
    const { image, bookName, author, category, review, tags, totalPages, yearOfPublishing, rating, publisher } = book;
    const [readTheBook , setReadTheBook] = useState(false)
    const Readnotify = () => {
        toast("Added to The Read List!");
        setReadTheBook(true);
        setItemLs(id);
        rmvWishList(id);
    };
    const Wishnotify = () => {
        toast("Added to The Wishlist!");
        setItemLsWish(id);
    }
    const AlreadyAddednotify = () => toast("Already Added In The ReadList!");
    return (
        <div className="mt-14 mb-40 flex gap-12">
            <div className="bg-[#1313130D] rounded-2xl flex justify-center items-center p-[73px] w-1/2">
                <img src={image} alt="" className="h-[550px]" />
            </div>
            <div className="w-1/2">
                <h3 className="text-[#131313] font-play text-[40px] font-bold">{bookName}</h3>
                <p className="text-[#131313CC] font-work text-xl font-medium mt-4">By : {author}</p>
                <hr className="border-[#13131326] border mt-6 mb-4" />
                <p className="text-[#131313CC] font-work text-xl font-medium mb-4">{category}</p>
                <hr className="border-[#13131326] border mb-6" />
                <p className="text-base font-work mb-6"><span className="text-[#131313] font-bold">Review :</span> <span className="text-[#131313B3] font-normal">{review}</span></p>
                <div className="flex gap-4 justify-start items-center">
                    <h3 className="text-[#131313] text-base font-work font-bold">Tag</h3>
                    <div className="flex gap-3">
                        {tags.map((tag , idx) => <Tag tag={tag} key={idx}></Tag>)}
                    </div>
                </div>
                <hr className="border-[#13131326] border mt-6 mb-4" />
                <div className="flex gap-32">
                    <div className="space-y-3">
                        <p className="text-[#131313B2] font-work text-base font-normal">Number of Pages :</p>
                        <p className="text-[#131313B2] font-work text-base font-normal">Publisher :</p>
                        <p className="text-[#131313B2] font-work text-base font-normal">Year of Publishing :</p>
                        <p className="text-[#131313B2] font-work text-base font-normal">Rating :</p>
                    </div>
                    <div className="space-y-3">
                        <p className="text-[#131313] font-medium text-base font-work">{totalPages}</p>
                        <p className="text-[#131313] font-medium text-base font-work">{publisher}</p>
                        <p className="text-[#131313] font-medium text-base font-work">{yearOfPublishing}</p>
                        <p className="text-[#131313] font-medium text-base font-work">{rating}</p>
                    </div>
                </div>

                <div className="flex gap-4 mt-8">
                    <button onClick={Readnotify}  className="text-[#131313] font-medium font-work text-lg px-8 py-4 rounded-lg border border-[#1313134D]">Read</button>
                    <button onClick={readTheBook === true ?AlreadyAddednotify :Wishnotify} className="text-[#FFF] font-medium font-work text-lg px-8 py-4 rounded-lg bg-[#50B1C9]">Wishlist</button>
                    <ToastContainer />
                </div>
            </div>

        </div>
    );
};

export default SingleBook;