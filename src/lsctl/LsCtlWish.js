const getItemLSWish = () => {
    const getItemFromLs = localStorage.getItem("wishBooks");
    if (getItemFromLs) {
        return JSON.parse(getItemFromLs);
    }
    return [];
}

const setItemLsWish = (id) => {
    const setItemFromLs = getItemLSWish();
    const exists = setItemFromLs.find(bookId => bookId === id);
    if (!exists) {
        setItemFromLs.push(id);
        localStorage.setItem("wishBooks", JSON.stringify(setItemFromLs));
    }
}

const rmvWishList = (id) => {
    const setItemFromLs = getItemLSWish();
    const exists = setItemFromLs.includes(id);
    if (exists) {
        const updatedList = setItemFromLs.filter(bookId => bookId !== id); // remove the matching ID
        localStorage.setItem("wishBooks", JSON.stringify(updatedList)); // update localStorage
    }
}


export {getItemLSWish , setItemLsWish , rmvWishList}