import React, { useContext, createContext, useState } from "react";
import { ethers } from "ethers";

const StateContext = createContext();

const contractAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

const ABI = [
  {
    inputs: [
      { internalType: "address", name: "_owner", type: "address" },
      { internalType: "string", name: "_title", type: "string" },
      { internalType: "string", name: "_description", type: "string" },
      { internalType: "uint256", name: "_target", type: "uint256" },
      { internalType: "uint256", name: "_deadline", type: "uint256" },
      { internalType: "string", name: "_image", type: "string" },
    ],
    name: "createCampaign",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "getCampaigns",
    outputs: [
      {
        components: [
          { internalType: "address", name: "owner", type: "address" },
          { internalType: "string", name: "title", type: "string" },
          { internalType: "string", name: "description", type: "string" },
          { internalType: "uint256", name: "target", type: "uint256" },
          { internalType: "uint256", name: "deadline", type: "uint256" },
          { internalType: "uint256", name: "amountCollected", type: "uint256" },
          { internalType: "string", name: "image", type: "string" },
        ],
        internalType: "struct CrowdFunding.Campaign[]",
        name: "",
        type: "tuple[]",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

export const StateContextProvider = ({ children }) => {
  const [address, setAddress] = useState("");
  const [contract, setContract] = useState(null);
  const [isLoading, setIsLoading] = useState(false); 

  
  const connect = async () => {
    try {
      if (!window.ethereum) return alert("Install MetaMask");

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();

      const contractInstance = new ethers.Contract(contractAddress, ABI, signer);

      setAddress(accounts[0]);
      setContract(contractInstance);

      console.log("Connected:", accounts[0]);
    } catch (error) {
      console.log(error);
      alert("Wallet connection failed");
    }
  };

  
  const publishCampaign = async (form) => {
    try {
      if (!contract) return alert("Please connect your wallet first");

      
      let numericTarget =
        typeof form.target === "string"
          ? form.target.replace("ETH", "").trim()
          : form.target.toString();

      
      let deadlineTimestamp;
      if (form.deadline.includes("/")) {
        const parts = form.deadline.split("/");
        deadlineTimestamp = new Date(`${parts[2]}-${parts[0]}-${parts[1]}`).getTime();
      } else {
        deadlineTimestamp = new Date(form.deadline).getTime();
      }

      setIsLoading(true);
      const tx = await contract.createCampaign(
        address,
        form.title,
        form.description,
        ethers.utils.parseEther(numericTarget),
        deadlineTimestamp,
        form.image
      );

      alert("Transaction in progress...");
      await tx.wait();
      alert("Campaign Created Successfully!");
    } catch (error) {
      console.log(error);
      alert("Error creating campaign: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  
  const getCampaigns = async () => {
    try {
      const data = await contract.getCampaigns();

      return data.map((campaign, i) => ({
        owner: campaign.owner,
        title: campaign.title,
        description: campaign.description,
        target: ethers.utils.formatEther(campaign.target),
        deadline: Number(campaign.deadline),
        amountCollected: ethers.utils.formatEther(campaign.amountCollected),
        image: campaign.image,
        pId: i,
      }));
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  return (
    <StateContext.Provider
      value={{
        address,
        connect,
        createCampaign: publishCampaign,
        getCampaigns,
        isLoading,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);