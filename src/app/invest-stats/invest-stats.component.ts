import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-invest-stats',
  templateUrl: './invest-stats.component.html',
  styleUrls: ['./invest-stats.component.scss']
})
export class InvestStatsComponent {

    @Input() labels: string[] = [];
  @Input() values: number[] = [];

  maxValue: number = 0;

  ngOnInit(): void {
    // Valeurs par défaut si aucun input
    if (this.labels.length === 0) {
      this.labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      this.values = [12, 19, 14, 18, 22, 16];
    }

    this.maxValue = Math.max(...this.values);
  }

}

