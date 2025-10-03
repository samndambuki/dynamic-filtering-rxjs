import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private baseUrl = 'http://localhost:3000/employees';

  constructor(private http: HttpClient) {}

  private employeesSubject = new BehaviorSubject<Employee[]>([]);
  employees$ = this.employeesSubject.asObservable();

  private searchTermSubject = new BehaviorSubject<string>('');
  searchTerm$ = this.searchTermSubject.asObservable();

  private deptSubject = new BehaviorSubject<string>('all');
  deptSubject$ = this.deptSubject.asObservable();

  filteredEmployees: Observable<Employee[]> = combineLatest([
    this.employees$,
    this.searchTerm$,
    this.deptSubject$,
  ]).pipe(
    map(([employees, term, dept]) => {
      const lowerTerm = term.toLowerCase();
      return employees.filter((emp) => {
        const matchesTerm = emp.name.toLowerCase().includes(lowerTerm);
        const matchesDept = dept === 'all' || emp.department === dept;
        return matchesTerm && matchesDept;
      });
    })
  );

  loadEmployees() {
    this.http.get<Employee[]>(this.baseUrl).subscribe((data) => {
      this.employeesSubject.next(data);
    });
  }

  updateSearchTerm(term: string) {
    this.searchTermSubject.next(term);
  }

  updateDept(dept: string) {
    this.deptSubject.next(dept);
  }
}
