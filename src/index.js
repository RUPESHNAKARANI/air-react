import React from 'react';
import ReactDOM from 'react-dom/client';

import Header from "./Header"

import Footer from './Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import Service from './Service'
import BlogSingle from './Blogsingle';
import ServicesSingle from './ServicesSingle';
import Blog1 from './Blog1';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<>
  <BrowserRouter>
      <Header/>
    <Routes>
        
        <Route path="/" element={<Home/>}  />
        <Route path="/services" element={ <Service/>}  />
         <Route path="/blog Single" element={ <BlogSingle/>}  />
           <Route path="/Blog" element={ <Blog1/>}  />
           <Route path="/Services Single" element={ <ServicesSingle/>}  />
               
    </Routes>

    <Footer/> 

 </BrowserRouter>
 
 


</>
  
);



