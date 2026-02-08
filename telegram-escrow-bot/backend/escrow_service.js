const { ethers } = require('ethers');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

// Configuration
const RPC_URL = process.env.MONAD_RPC_URL || "https://testnet-rpc.monad.xyz/"; // Replace with actual RPC if different
const PRIVATE_KEY = process.env.PRIVATE_KEY;
// const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

// MOCK MODE LOGIC
// We use mock mode if:
// 1. PRIVATE_KEY is missing
// 2. PRIVATE_KEY says "your_wallet_private_key_here" (default in .env)
// 3. PRIVATE_KEY is too short to be real
const isPlaceholder = !PRIVATE_KEY || PRIVATE_KEY.includes('your_') || PRIVATE_KEY.length < 32;
// FORCE MOCK MODE FOR TESTING
const MOCK_MODE = true; // Set to 'isPlaceholder' to enable real blockchain when ready

console.log("=== ESCROW SERVICE CONFIG ===");
console.log("PRIVATE_KEY provided:", !!PRIVATE_KEY);
console.log("Is Placeholder/Invalid:", isPlaceholder);
console.log("MOCK_MODE ACTIVE:", MOCK_MODE);
console.log("=============================");


async function fundEscrow(amount, freelancerAddress) {
    if (MOCK_MODE) {
        console.log(`[MOCK] Funding escrow: ${amount} for freelancer ${freelancerAddress}`);
        return {
            success: true,
            hash: "0x" + Math.random().toString(16).substr(2, 64), // Random mock hash
            escrowId: Math.floor(Math.random() * 1000)
        };
    }

    try {
        // Real blockchain interaction implementation
        // const provider = new ethers.JsonRpcProvider(RPC_URL);
        // const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
        // const contract = new ethers.Contract(CONTRACT_ADDRESS, ESCROW_ABI, wallet);
        // const tx = await contract.createEscrow(freelancerAddress, "Project Escrow", { value: ethers.parseEther(amount.toString()) });
        // await tx.wait();
        // return { success: true, hash: tx.hash };
        throw new Error("Real blockchain implementation pending contract deployment");
    } catch (error) {
        console.error("Escrow Fund Error:", error);
        return { success: false, error: error.message };
    }
}

async function releaseFunds(escrowId, amount = null) {
    if (MOCK_MODE) {
        const amountMsg = amount ? `Amount: ${amount}` : "Full Amount";
        console.log(`[MOCK] Releasing funds for escrow ID: ${escrowId}. ${amountMsg}`);
        return {
            success: true,
            hash: "0x" + Math.random().toString(16).substr(2, 64)
        };
    }

    // Real implementation placeholder
    return { success: false, error: "Not implemented in real mode yet" };
}

module.exports = { fundEscrow, releaseFunds };
