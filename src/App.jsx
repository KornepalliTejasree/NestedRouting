import React from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Navbar from './components/Navbar'
import Products from './components/Products'
import ProductDetailed from './components/ProductDetailed'
import NotFound from './components/NotFound'
import Shop from './components/Shop'
import Women from './components/Women'
import Men from './components/Men'

const App = () => {
  const router=createBrowserRouter([
    {path:"/",
    element:<div>
    <Navbar />
    <Home />
    </div>
    },
    {path:"/about",
    element:<div>
    <Navbar />
    <About />
    </div>
    },
    {path:"/products",
    element:<div>
    <Navbar />
    <Products />
    </div>
    },
    {path:"/products/:id",
    element:<div>
    <Navbar />
    <ProductDetailed />
    </div>
    },
    {path:"*",
    element:<div>
    
    <NotFound />
    </div>
    },
    {path:"/shop",
    element:<div>
      <Navbar />
    <Shop />
    </div>,
    children:[{
      path:"men",
      element:<div>
        <Men/>
        </div>
    },{path:"women",
      element:<div>
        <Women/>
        </div>},]
    },
  ])
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
