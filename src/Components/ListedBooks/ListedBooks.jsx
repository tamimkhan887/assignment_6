import "./ListedBooks.css";
import { Link, Outlet, useLocation } from "react-router";

const ListedBooks = () => {
    const location = useLocation();
    return (
        <div>
            <div className="bg-[#1313130D] rounded-2xl py-8 mt-9">
                <h3 className="text-[#131313] font-work text-3xl font-bold text-center">Books</h3>
            </div>

            <div className="mt-14 mb-2 gap-4 flex">
                <p>
                    <Link
                        className={
                            location.pathname === "/listedBooks/readBooks"
                                ? "activeRoute"
                                : "route"
                        }
                        to="/listedBooks/readBooks"
                    >
                        Read Books
                    </Link>
                </p>
                <p>
                    <Link
                        className={
                            location.pathname === "/listedBooks/wishlistBooks"
                                ? "activeRoute"
                                : "route"
                        }
                        to="/listedBooks/wishlistBooks"
                    >
                        Wishlist Books
                    </Link>
                </p>
            </div>
            <hr className="mt-[10px]" />

            <div>
                <Outlet />
            </div>
        </div>
    );
};

export default ListedBooks;
