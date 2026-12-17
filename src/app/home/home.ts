import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IGX_NAVIGATION_DRAWER_DIRECTIVES } from '@infragistics/igniteui-angular/navigation-drawer';
import { IgxNavbarComponent } from '@infragistics/igniteui-angular/navbar';
import { IgxRippleDirective } from '@infragistics/igniteui-angular/directives';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxNavbarComponent, IgxRippleDirective],
})
export class Home {}
