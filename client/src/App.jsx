import React from 'react';
import { Route, Routes } from 'react-router-dom';

import { Sidebar, Navbar } from './components';
import { CampaignDetails, CreateCampaign, Home, Profile } from './pages';
import { useStateContext } from './context'; // make sure context/index.jsx exists

const App = () => {
  const { connect, address } = useStateContext(); // get wallet connect function and address

  return (
    <div className="relative sm:-8 p-4 bg-[#13131a] min-h-screen flex flex-row">
      <div className="sm:flex hidden mr-10 relative">
        <Sidebar />
      </div>

      <div className="flex-1 max-sm:w-full max-w-[1280px] mx-auto sm:pr-5">
        <Navbar />

        {/* Wallet Connect Section */}
        <div className="flex justify-end mb-4">
          {address ? (
            <p className="text-white">Connected: {address.slice(0, 6)}...{address.slice(-4)}</p>
          ) : (
            <button
              onClick={connect}
              className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded"
            >
              Connect Wallet
            </button>
          )}
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create-campaign" element={<CreateCampaign />} />
          <Route path="/campaign-details/:id" element={<CampaignDetails />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;