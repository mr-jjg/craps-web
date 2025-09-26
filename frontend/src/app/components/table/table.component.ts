import { Component, OnInit } from '@angular/core';
import { TableService } from '../../services/table.service';
import { Player } from '../../models/player';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-table',
  imports: [NgFor, NgIf],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent implements OnInit 
{
  table: Player[] = [];
  shooterIndex: number = -1;

  constructor(private tableService: TableService) { console.log('Constructing the TableComponent') }

  ngOnInit() {
    this.tableService.getTable().subscribe((data) => {
      console.log('Table updated:', data);
      this.table = data;
    });
    this.tableService.getShooter().subscribe((data) => {
      console.log('Shooter index updated:', data);
      this.shooterIndex = data;
    });
  }
}
