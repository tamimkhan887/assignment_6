import { useNavigate } from "react-router";

const Banner = () => {
    const navigate = useNavigate();

    const handleToGoListedBooks = () => {
        navigate("/listedBooks");
    };

    return (
        <div className="flex justify-center items-center bg-[#1313130D] rounded-3xl mt-14 py-20">
            <div className="space-y-12 w-1/2">
                <h3 className="font-play text-[#131313] text-[56px] font-bold">
                    Books to freshen up <br /> your bookshelf
                </h3>
                <button
                    onClick={handleToGoListedBooks}
                    className="font-work text-white text-xl font-bold bg-[#23BE0A] rounded-lg px-7 py-5"
                >
                    View The List
                </button>
            </div>

            <div>
                <img src="/bannerBook.png" alt="Banner Book" className="h-96 w-80" />
            </div>
        </div>
    );
};

export default Banner;
