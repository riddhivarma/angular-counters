import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-app');
  count=0;
  cnt=0;
  changeCount(value:string){
    if(value=='increment') this.count++;
    else if(value=='decrement') this.count--;
    else if(value=='dec' && this.cnt>0) this.cnt--;
    else if(value=='inc') this.cnt++;
    else if(value=='dec' && this.cnt==0) alert("I said I'm biased af & hate negatives, you idiot!");
  };
  resetCount(value:string){
    if(value=='count') this.count=0;
    else if(value=='cnt') this.cnt=0;
  }
}
