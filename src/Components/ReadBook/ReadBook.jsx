import { CiLocationOn } from "react-icons/ci";
import { BsPeople } from "react-icons/bs";
import { AiFillFileText } from "react-icons/ai";
import Tag from "../Tag/Tag";
const ReadBook = ({ readBook }) => {
    const { image, bookName, author, tags, yearOfPublishing, publisher
        , totalPages, category, rating } = readBook
    return (
        <div className="flex gap-6 border border-[#13131326] rounded-2xl p-6">
            <div className="bg-[#1313130D] rounded-2xl px-12 py-7">
                <img src={image} alt="" className="h-48 w-36" />
            </div>
            <div >
                <h3 className="text-[#131313] font-play text-2xl font-bold mb-4">{bookName}</h3>
                <p className="text-[#131313CC] font-work text-base font-medium">By: {author}</p>
                <div className="mt-4 flex justify-center items-center gap-4">
                    <div className="flex gap-4 justify-start items-center">
                        <h3 className="text-[#131313] text-base font-work font-bold">Tag</h3>
                        <div className="flex gap-3">
                            {tags.map((tag, idx) => <Tag tag={tag} key={idx}></Tag>)}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <CiLocationOn size={24} color="#131313CC" />
                        <p className="text-[#131313CC] font-work text-base font-normal">Year of Publishing: {yearOfPublishing}</p>
                    </div>
                </div>
                <div className="flex gap-4 mt-4">
                    <div className="flex gap-2">
                        <BsPeople size={24} color="#13131399" />
                        <p className="text-[#13131399] font-work text-base font-normal">Publisher: {publisher}</p>
                    </div>
                    <div className="flex gap-2">
                        <AiFillFileText size={24} color="#13131399" />
                        <p className="text-[#13131399] font-work text-base font-normal">Page: {totalPages}</p>
                    </div>
                </div>
                <hr className="my-4 border-[#13131326] border"/>

                <div className="flex gap-3">
                    <div className="py-3 px-5 bg-[#328EFF26] rounded-[30px]">
                        <p className="text-[#328EFF] font-work text-base font-normal">Category: {category}</p>
                    </div>
                    <div className="py-3 px-5 bg-[#FFAC3326] rounded-[30px]">
                        <p className="text-[#FFAC33] font-work text-base font-normal">Rating: {rating}</p>
                    </div>
                    <div className="py-[10px] px-6 bg-[#23BE0A] rounded-[30px]">
                        <p className="text-[#FFFFFF] font-work text-lg font-medium">View Details</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReadBook;