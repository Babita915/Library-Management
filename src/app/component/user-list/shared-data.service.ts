import { Injectable } from "@angular/core";


@Injectable({providedIn: 'root'})

export class sharedDataService {
  grades = [
   'Nursery', 'LKG', 'UKG',
   '1', '2','3','4','5','6','7','8','9','10','11','12'
];
  
sections = ['A','B','C','D','E'];

languages = [
    'English', 'Hindi', 'Marathi', 'French', 'Spanish', 'German', 'Japanese', 'Chinese'
];

bookStatus = [
    'Available', 'Unavailable', 'On Order', 'Out of Print'
];

subjects = ['Mathematics', 'Physics', 'Hindi', 'Chemistry', 'Biology', 'Science', 'Social Science'];

genders = ['Male', 'Female', 'Other'];

constructor() { }

getGrades(): string[] {
    return this.grades;
}

getSections(): string[] {
    return this.sections;
}

getSubjects(): string[] {
    return this.subjects;
}

getBookStatuses(): string[] {
    return this.bookStatus;
}

getGenders(): string[] {
    return this.genders;
}
getLanguages(): string[] {
    return this.languages;
}
}

