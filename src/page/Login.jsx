import { Link, useNavigate } from 'react-router-dom';
import login from '../assets/images/login/login.svg'
import { useContext } from 'react';
import { AuthContext } from '../authProvider/AuthProvider';

const Login = () => {
    const {signIn}=useContext(AuthContext)
    const navigate=useNavigate()
    const handleLogin=(e)=>{
        e.preventDefault()
        const form=e.target;
        const email=form.email.value
        const password=form.password.value;
        console.log(email,password)
        signIn(email,password)
          .then((result) => {
    const user = result.user;
    console.log(user)
    navigate('/')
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
        <h2 className="text-3xl text-center mt-4">Please Login Your Account</h2>
      <form onSubmit={handleLogin} className="card-body">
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
          <button className="btn bg-[#FF3811] text-white">Login</button>
        </div>
      </form>
      <h3 className='text-center text-xl mb-4'>Don't have already any account ? Please <Link className='text-[#FF3811]' to="/register">Register</Link></h3>
    </div>
  </div>
</div>
    );
};

export default Login;