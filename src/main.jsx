import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./Components/index.css"
import App from './Components/App'
import About from './Components/About'
import Contact from './Components/Contact'
import Error from './Components/Error'
import Cart from './Components/Cart'
import RestaurantsMenu from './Components/RestaurantsMenu'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Body from './Components/Body'



const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "/",
        element: <Body/>,
      },
      {
        path: "/about",
        element: <About/>,
      },
      {
        path: "/contact",
        element: <Contact/>,
      },
      {
        path: "/cart",
        element: <Cart/>,
      }, 
      {
        path: "/restaurant/:resId",
        element: <RestaurantsMenu/>,
      },
    ],
    errorElement: <Error/>,
  }
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter}/>
  </StrictMode>,
)
