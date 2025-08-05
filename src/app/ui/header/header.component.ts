import { Profile } from './../../services/profile.service';
import {
  Component,
  computed,
  effect,
  EventEmitter,
  HostListener,
  Input,
  input,
  Output,
  signal,
  SimpleChanges,
} from '@angular/core';
import { ImgUrlPipe } from '../../pipe/img-url.pipe';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-header',
  imports: [ImgUrlPipe, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  //  можно сразу сделать props сигналом как в React
  profile = input<Profile>();

  ngOnInit(): void {
    console.log(this.profile());
  }
}
