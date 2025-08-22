# DAO System Demo - Snapshot Voting + Gnosis Safe Multisig Execution

## Overview
This project demonstrates a minimal DAO flow on Sepolia testnet:
1. Deploy a Governor contract controlling a `Box.sol` storage.
2. Create a Snapshot space for off-chain voting with ERC-20 governance tokens.
3. Use a **Gnosis Safe multisig (2-of-2)** to execute the vote result on-chain.

---

## 1. Snapshot Space & Proposal

- **Space URL**: [Snapshot Space – `mepho.eth` (testnet)](https://testnet.snapshot.box/#/s-tn:mepho.eth)  
  This is where the community (you) can vote on proposals.

- **Live proposal**: [Store `77` in Box](https://testnet.snapshot.box/#/s-tn:mepho.eth/proposal/0xd9646dc69c1814d2c0db0b7fcee089d22df1b38e443fd7eccb491b339dd45479)  

- **Signal Vote**: *“Should we store 77 in the Box contract?”* conducted via Snapshot → [View Vote](https://testnet.snapshot.box/#/s-tn:mepho.eth)

These links prove you configured off-chain voting with an ERC-20 token (voting strategy had been added appropriately).

---

## 2. ENS / Space Identity
- **ENS name on Sepolia**: [mepho.eth on Sepolia ENS](https://sepolia.app.ens.domains/mepho.eth)

This ENS is used as your Snapshot space identifier and shows ownership of both the Snapshot space and Gnosis Safe.

---

## 3. Gnosis Safe Setup & Transaction Flow

- **Safe transaction history**: [Gnosis Safe Safe Page](https://app.safe.global/transactions/history?safe=sep:0xfA3386a0De5B02d3d8F1D44473b1533acCF075a6)

- **Box contract (Sepolia)**: `0xAeFc30122387777a126c98bF9B3CB6B8E1aD00aF`

### What you did:
1. Deployed a Safe on **Sepolia**.
2. Added one additional owner to reach **2 owners total**.
3. Set **threshold = 2** (a true multisig).
4. Created a test transaction (`store(77)`) that:
   - Required **2/2 signatures**,
   - Was executed successfully **only after** both signers confirmed.

Your Safe now enforces genuine multisig security. The transaction history proves both signing and execution occurred.

---

## 4. Summary of Steps & Proofs

| Step | What Was Done | Proof / Link |
|------|----------------|--------------|
| 1 | Deployed contracts (GovernanceToken, TimeLock, Governor, Box) and transferred `Box` ownership to the Safe | Local deploy logs / Hardhat artifacts |
| 2 | Created Snapshot space `mepho.eth` | Snapshot space link |
| 3 | Submitted and voted on “store 77 in Box” proposal | Proposal link |
| 4 | Created Gnosis Safe, added second signer (2/2 threshold) | Set up screenshot / Safe settings |
| 5 | Executed `store(77)` via Safe with 2 signatures | Safe transaction history link and screenshot |
| 6 | Finalized repo with `.env` ignored and appropriate `.gitignore` | GitHub repo visibility / `.gitignore` contents |

---

## 5. How to Demo to Prof

1. **Introduce** the purpose: “We implemented a mini-DAO flow: off-chain voting via Snapshot, on-chain execution controlled by a secure multisig.”
2. **Navigate** quickly through:
   - Snapshot space → show ability to vote.
   - Gnosis Safe → show owners, threshold 2/2.
   - Transaction history → display 2-of-2 signing and execution.
   - (Optionally) `retrieve()` the Box to show the vote result was carried out.
3. **Explain** your choice of npm over Yarn, and mention that the CI config requires minor update and is not a functional blocker.

---

## 6. Tech Notes (Advanced)

- Smart contracts use OpenZeppelin Governor modules.
- Snapshot strategy: `erc20-balance-of` (delegation optional).
- Safe uses app UI **Transaction Builder** for custom `store(uint256)` call.
- Gnosis Safe multisig ensures **trustless finality**: decisions require both owners.

---

Thanks for reviewing! All the key parts are covered, and the proof of governance + multisig execution is visible in the UI links above. Let me know if you want to add unit tests, more documentation, or move on to the next module!