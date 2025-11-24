import React from "react";
import Testimonial from './Testimonial';
import Partner from './Partner';
import Blog from './Blog';
import City from './City';
import Hiro from './Hiro';
import Planetype from './Planetype';
import Luxury from './Luxury';
import Dreams from './Dreams';
import Travel from './Travel';
import Clients from './Clients';
import Popular from './Popular';
import Team from './Team';
import Header from "./Header";


const Home =() =>{
    return(
        <>
<Hiro/>
<Planetype/>  
<Luxury/>
<Dreams/>
<Travel/>
<Clients/>
<Popular/> 
<City/>
<Team/>
<Testimonial/>
<Partner/>
<Blog/>
        
        </>
    )
}
export default Home