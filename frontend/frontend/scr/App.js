import { useState } from "react";
import { ethers } from "ethers";
import Web3Modal from "web3modal";
import Records from "../artifacts/contracts/Records.sol/Records.json";

const CONTRACT_ADDRESS = "배포된_컨트랙트_주소";

function App() {
  const [name, setName] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [records, setRecords] = useState([]);

  async function connectWallet() {
    const web3Modal = new Web3Modal();
    const connection = await web3Modal.connect();
    const provider = new ethers.BrowserProvider(connection);
    const signer = await provider.getSigner();
    return signer;
  }

  async function addRecord() {
    const signer = await connectWallet();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, Records.abi, signer);
    const tx = await contract.addRecord(name, fileUrl);
    await tx.wait();
    alert("Record saved!");
  }

  async function getRecords() {
    const signer = await connectWallet();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, Records.abi, signer);
    const userAddress = await signer.getAddress();
    const result = await contract.getRecords(userAddress);
    setRecords(result);
  }

  return (
    <div>
      <h1>My Records</h1>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="File URL" onChange={e => setFileUrl(e.target.value)} />
      <button onClick={addRecord}>Save</button>
      <button onClick={getRecords}>Load My Records</button>

      <ul>
        {records.map((r, i) => (
          <li key={i}>{r.name} - <a href={r.fileUrl}>{r.fileUrl}</a></li>
        ))}
      </ul>
    </div>
  );
}

export default App;
