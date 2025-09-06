// contract.algo.ts
import {
  Contract,
  abimethod,
  GlobalState,
  Uint64,
} from "@algorandfoundation/algorand-typescript";
import type { uint64 } from "@algorandfoundation/algorand-typescript";

export class SportsTeam extends Contract {
  // Store team name as a string (bytes under the hood)
  public teamName = GlobalState<string>({ key: "teamName", initialValue: "" });

  // Wins and losses as uint64 counters
  public wins = GlobalState<uint64>({ key: "wins", initialValue: Uint64(0) });
  public losses = GlobalState<uint64>({ key: "losses", initialValue: Uint64(0) });

  // Set or change the favorite team
  @abimethod()
  public setTeam(name: string): string {
    this.teamName.value = name;
    return "Team set: " + name;
  }

  // Record a win → increments wins
  @abimethod()
  public recordWin(): uint64 {
    this.wins.value = this.wins.value + Uint64(1);
    return this.wins.value;
  }

  // Record a loss → increments losses
  @abimethod()
  public recordLoss(): uint64 {
    this.losses.value = this.losses.value + Uint64(1);
    return this.losses.value;
  }

  // Get full record summary (string-safe version, no template literals!)
  @abimethod()
  public getRecord(): string {
    return "Team: " + this.teamName.value +
           " | Wins: " + this.wins.value.toString() +
           " | Losses: " + this.losses.value.toString();
  }
}
