const getItemLS = () => {
    const getItemFromLs = localStorage.getItem("books");
    if (getItemFromLs) {
        return JSON.parse(getItemFromLs);
    }
    return [];
}

const setItemLs = (id) => {
    const setItemFromLs = getItemLS();
    const exists = setItemFromLs.find(bookId => bookId === id);
    if (!exists) {
        setItemFromLs.push(id);
        localStorage.setItem("books", JSON.stringify(setItemFromLs));
    }
}

export {getItemLS , setItemLs}