import { createRoot } from 'react-dom/client'
import './index.css'
import Root from './Components/Root/Root';
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router";
import Home from './Components/Home/Home';
import ListedBooks from './Components/ListedBooks/ListedBooks';
import PagesToRead from './Components/PagesToRead/PagesToRead';
import SingleBook from './Components/SIngleBook/SingleBook';
import ReadBooks from './Components/ReadBooks/ReadBooks';
import WishListBooks from './Components/WishListBooks/WishListBooks';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/listedBooks",
        element: <ListedBooks></ListedBooks>,
        children: [
          {
            index: true ,
            element: <Navigate to="readBooks" replace />
          },
          {
            path: "/listedBooks/readBooks",
            element: <ReadBooks></ReadBooks>,
            loader: () => fetch("../public/Data/BooksData.json")
          },
          {
            path: "/listedBooks/wishlistBooks",
            element: <WishListBooks></WishListBooks>,
            loader: () => fetch("../public/Data/BooksData.json")
          },
        ]
      }, {
        path: "/pagesToRead",
        element: <PagesToRead></PagesToRead>,
        loader: () => fetch("Data/BooksData.json")
      },
      {
        path: "/:BookID",
        element: <SingleBook></SingleBook>,
        loader: () => fetch("Data/BooksData.json")
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
