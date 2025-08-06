import bg5 from '../assets/images/banner/5.jpg'
import bg6 from '../assets/images/banner/6.jpg'

const About = () => {
    return (
     <div class="hero bg-base-200 pt-24 pb-32 rounded-xl mt-6 mb-12">
  <div class="hero-content flex-col lg:flex-row  gap-24 mx-8 ">
    <div className='relative'>
        <img className='w-80 h-80' src={bg5} alt="" />
        <img className=' w-60 h-60 absolute right-[-70px] bottom-[-70px] border-8 border-white rounded-xl' src={bg6} alt="" />
        </div>
    <div className='w-1/2'>
    <h2 className='text-[#FF3811] text-2xl font-semibold'>About Us</h2>
      <h1 class="text-5xl font-bold ">We are qualified & of experience in this field</h1>
      <p class="py-6">
   There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. <br /><br />the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. 
      </p>
      <button class="btn bg-[#FF3811] text-white">Get More Info</button>
    </div>
  </div>
</div>
    );
};

export default About;