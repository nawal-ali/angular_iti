import { Component } from '@angular/core';
import { ArrayOfImgs } from '../../models/ArrayOfImgs';

@Component({
  selector: 'app-slider',
  imports: [],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css'
})
export class SliderComponent {
  imgs = new ArrayOfImgs(['./imgs/iti2.png','./imgs/iti3.png','./imgs/iti4.png','./imgs/iti5.png','./imgs/iti6.jpg']);
  currentImg: string = this.imgs.imgs[0];
  currentIndex: number = 0;
  interval: number = 0;
  handlePlay(){
    this.interval = setInterval(() => {
      this.handleNext();
    }, 1000);
  }
  handlePrev(){
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.currentImg = this.imgs.imgs[this.currentIndex];
    }
  }
  handleNext(){
    if (this.currentIndex < this.imgs.imgs.length - 1) {
      this.currentIndex++;
      this.currentImg = this.imgs.imgs[this.currentIndex];
    }
  }
  handleStop(){
    clearInterval(this.interval);
  }

}
