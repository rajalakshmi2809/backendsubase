import React from 'react';

const Login = () => {
  return (
    <div className="flex items-center justify-center h-full py-20">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login</h2>
        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input type="email" placeholder="Enter your email" className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input type="password" placeholder="Enter your password" className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500" required />
          </div>
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4 transition-colors">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
