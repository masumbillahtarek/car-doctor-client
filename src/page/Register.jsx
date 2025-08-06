import { Link } from 'react-router-dom';
import login from '../assets/images/login/login.svg'
import { useContext } from 'react';
import { AuthContext } from '../authProvider/AuthProvider';

const Register = () => {
    const {createUser}=useContext(AuthContext)
       const handleRegister=(e)=>{
        e.preventDefault()
        const form=e.target;
        const name=form.name.value;
        const email=form.email.value
        const password=form.password.value;
        console.log(email,password)
        createUser(email,password)
          .then((result) => {
    const user = result.user;
    console.log(user)
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode,errorMessage)
  });
    }
    return (
        <div className="hero bg-base-200 min-h-screen px-10">
  <div className="hero-content flex-col lg:flex-row gap-12">
    <div className="text-center lg:text-left">
      <img src={login} alt="" />
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="text-3xl text-center mt-4 px-2">Please Register Your Account</h2>
      <form onSubmit={handleRegister} className="card-body">
           <div className="form-control">
          <label className="label">
            <span className="label-text">Name</span>
          </label>
          <input type="text" name='name' placeholder="Name" className="input input-bordered" required />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input type="email" name='email' placeholder="Email" className="input input-bordered" required />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input type="password" name='password' placeholder="password" className="input input-bordered" required />
          <label className="label">
            <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
          </label>
        </div>
        <div className="form-control mt-6 mx-auto">
          <button className="btn bg-[#FF3811] text-white">Register</button>
        </div>
      </form>
      <h3 className='text-center text-xl mb-4'>Have already an account. Please <Link className='text-[#FF3811]' to="/login">Login</Link></h3>
    </div>
  </div>
</div>
    );
};

export default Register;