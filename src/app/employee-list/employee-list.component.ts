import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-employee-list',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    CommonModule,
    MatCardModule,
    MatListModule,
  ],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss',
})
export class EmployeeListComponent implements OnInit {
  employees$!: Observable<Employee[]>;
  constructor(private employeeService: EmployeeService) {}
  ngOnInit(): void {
    this.employeeService.loadEmployees();
    this.employees$ = this.employeeService.filteredEmployees;
    console.log('employees : ', this.employees$);
  }
  onSearch(term: string) {
    this.employeeService.updateSearchTerm(term);
  }
  onDeptChange(dept: string) {
    this.employeeService.updateDept(dept);
  }
}
