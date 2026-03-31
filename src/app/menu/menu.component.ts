import { Component } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-menu',
  imports: [MatButtonModule, MatToolbarModule, RouterLink, MatIcon],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {
  userName: string = 'Guest'; // This can be dynamically set based on your authentication logic

}
