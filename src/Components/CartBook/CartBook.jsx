import { useNavigate } from "react-router";
import Tag from "../Tag/Tag";
import { CiStar } from "react-icons/ci";
const CartBook = ({ book }) => {
    const {id , image, tags, bookName, category, author, rating
    } = book;

    const navigate = useNavigate();

    const handleSingleBooks = () =>{
        navigate(`/${id}`)
    }
    return (
        <div onClick={handleSingleBooks} className="border border-[#13131326] rounded-2xl p-6">
            <div className="bg-[#F3F3F3] rounded-2xl flex justify-center items-center p-9">
                <img src={image} alt="" className="h-48" />
            </div>
            <div>
                <div className="flex gap-3 mt-6">
                    {
                        tags.map((tag , idx) => <Tag tag={tag} key={idx}></Tag>)
                    }
                </div>
                <h3 className="text-[#131313] font-bold text-2xl font-play mt-4">{bookName}</h3>
                <p className="text-[#131313CC] text-base font-work font-medium mt-4">By : {author}</p>
                <hr className="border-dashed border-[#13131326] my-5" />
                <div className="flex justify-between">
                    <p className="text-[#131313CC] font-work text-base font-medium">{category}</p>
                    <div className="flex gap-2">
                        <p className="text-[#131313CC] font-work text-base font-medium">{rating}</p>
                        <CiStar size={20} color="#424242" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartBook;