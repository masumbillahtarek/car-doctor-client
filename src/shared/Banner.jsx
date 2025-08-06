import bg1 from '../assets/images/banner/1.jpg'
import bg2 from '../assets/images/banner/2.jpg'
import bg3 from '../assets/images/banner/3.jpg'
import bg4 from '../assets/images/banner/4.jpg'
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
const Banner = () => {
    return (
       <div className="carousel w-full h-[600px] rounded-xl my-6">
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src={bg1}
      className="w-full " />
      <div className='absolute z-10 h-[600px] bg-[#11111136] w-full rounded-xl'>
       <div className='w-1/2 text-white my-52 ml-8'>
         <h3 className='text-6xl font-bold '>Affordable Price For Car Servicing</h3>
        <p className='text-xl my-3'>There are many variations of passages of  available, but the majority have suffered alteration in some form</p>
        <button className="mr-6 btn border-[#FF3811] text-[#FF3811]">Discover More</button>
        <button className="btn border-[#FF3811] text-[#FF3811]">Latest Project</button>
       </div>
        </div>
    <div className="absolute flex z-20 gap-10 bottom-4 right-6">
      <a href="#slide4" className="btn btn-circle"><FaArrowLeft /></a>
      <a href="#slide2" className="btn btn-circle"><FaArrowRight /></a>
    </div>
  </div>
  <div id="slide2" className="carousel-item relative w-full">
    <img
      src={bg2}
      className="w-full" />
         <div className='absolute z-10 h-[600px] bg-[#11111136] w-full rounded-xl'>
       <div className='w-1/2 text-white my-52 ml-8'>
         <h3 className='text-6xl font-bold '>Affordable Price For Car Servicing</h3>
        <p className='text-xl my-3'>There are many variations of passages of  available, but the majority have suffered alteration in some form</p>
        <button className="mr-6 btn border-[#FF3811] text-[#FF3811]">Discover More</button>
        <button className="btn border-[#FF3811] text-[#FF3811]">Latest Project</button>
       </div>
        </div>
      <div className="absolute z-20 flex gap-10 bottom-4 right-6">
      <a href="#slide1" className="btn btn-circle"><FaArrowLeft /></a>
      <a href="#slide3" className="btn btn-circle"><FaArrowRight /></a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      src={bg3}
      className="w-full" />
         <div className='absolute z-10 h-[600px] bg-[#11111136] w-full rounded-xl'>
       <div className='w-1/2 text-white my-52 ml-8'>
         <h3 className='text-6xl font-bold '>Affordable Price For Car Servicing</h3>
        <p className='text-xl my-3'>There are many variations of passages of  available, but the majority have suffered alteration in some form</p>
        <button className="mr-6 btn border-[#FF3811] text-[#FF3811]">Discover More</button>
        <button className="btn border-[#FF3811] text-[#FF3811]">Latest Project</button>
       </div>
        </div>
     <div className="absolute z-20 flex gap-10 bottom-4 right-6">
      <a href="#slide2" className="btn btn-circle"><FaArrowLeft /></a>
      <a href="#slide4" className="btn btn-circle"><FaArrowRight /></a>
    </div>
  </div>
  <div id="slide4" className="carousel-item relative w-full">
    <img
      src={bg4}
      className="w-full" />
         <div className='absolute z-10 h-[600px] bg-[#11111136] w-full rounded-xl'>
       <div className='w-1/2 text-white my-52 ml-8'>
         <h3 className='text-6xl font-bold '>Affordable Price For Car Servicing</h3>
        <p className='text-xl my-3'>There are many variations of passages of  available, but the majority have suffered alteration in some form</p>
        <button className="mr-6 btn border-[#FF3811] text-[#FF3811]">Discover More</button>
        <button className="btn border-[#FF3811] text-[#FF3811]">Latest Project</button>
       </div>
        </div>
       <div className="absolute z-20 flex gap-10 bottom-4 right-6">
      <a href="#slide3" className="btn btn-circle"><FaArrowLeft /></a>
      <a href="#slide1" className="btn btn-circle"><FaArrowRight /></a>
    </div>
  </div>
</div>
    );
};

export default Banner;