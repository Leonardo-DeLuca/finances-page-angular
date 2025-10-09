import { Component } from '@angular/core';
import { AccountCard } from "./components/account-card/account-card";
import { TotalCard } from "./components/total-card/total-card";

@Component({
  selector: 'app-dashboard',
  imports: [AccountCard, TotalCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

}
