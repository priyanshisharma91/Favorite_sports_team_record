# 🏆 Favorite Sports Team Record (Algorand dApp)

## 📖 Project Description
This project is a **beginner-friendly Algorand smart contract** built in TypeScript using [TEALScript](https://github.com/algorandfoundation/tealscript).  
It allows you to **track your favorite sports team** by storing its name, wins, and losses directly on the Algorand blockchain.  

The goal of this dApp is to help developers new to Algorand understand how to:
- Define **global state variables** (team name, wins, losses).  
- Write **simple contract functions** to update and retrieve values.  
- Expose functions via the **ABI** so they can be called from wallets or frontends.  

---

## ⚡ What it does
- Lets you **set your favorite team’s name**.  
- Records a **win** or a **loss** for that team.  
- Provides a **summary of the record** (team name, total wins, total losses).  
- Stores all data on-chain for transparency and immutability.  

---

## ✨ Features
- ✅ Simple and clean **TypeScript smart contract**  
- ✅ Uses **Algorand TEALScript** for readability  
- ✅ Beginner-friendly syntax with comments  
- ✅ Easy to extend (add more stats like draws, points, players, etc.)  
- ✅ Compatible with **Algokit** and **sandbox testing**  

---

## 🔗 Deployed Smart Contract
`XXX`  
(*Replace with your deployed contract address or explorer link*)  

---

## 📝 Smart Contract Code
```ts
//paste your code
import {
  Contract,
  abimethod,
  GlobalState,
  uint64,
  Bytes,
} from "@algorandfoundation/algorand-typescript";

export class SportsTeam extends Contract {
  // store team name as bytes (strings are accepted and treated as utf8)
  public teamName = GlobalState<string>({ key: "teamName", initialValue: "" });

  // wins / losses as uint64 counters
  public wins = GlobalState<uint64>({ key: "wins", initialValue: 0 });
  public losses = GlobalState<uint64>({ key: "losses", initialValue: 0 });

  // set or change the favorite team name
  @abimethod()
  public setTeam(name: string): string {
    // bytes APIs accept plain strings (they'll be UTF-8 encoded)
    this.teamName.value = name;
    return `Team set: ${name}`;
  }

  // record a win (increments wins by 1); returns new wins count
  @abimethod()
  public recordWin(): uint64 {
    this.wins.value = this.wins.value + 1; // uint64 arithmetic
    return this.wins.value;
  }

  // record a loss (increments losses by 1); returns new losses count
  @abimethod()
  public recordLoss(): uint64 {
    this.losses.value = this.losses.value + 1;
    return this.losses.value;
  }

  // return a readable summary
  @abimethod()
  public getRecord(): string {
    return `Team: ${this.teamName.value} | Wins: ${this.wins.value} | Losses: ${this.losses.value}`;
  }
}