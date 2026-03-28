import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';
import { Admin, Moderator, RegularUser, SuperUser } from './user.types';

@Component({
  selector: 'app-root',
  template: `<h1>test</h1>`,
})
export class AppComponent implements OnInit {
  constructor(private userService: UserService) {}

  ngOnInit(): void {
    const admin: Admin = {
      name: 'Alice',
      email: 'alice@example.com',
      createUser: (user) => console.log(`Creating user: ${user.name}`),
    };

    const moderator: Moderator = {
      name: 'Bob',
      email: 'bob@example.com',
      banUser: (user) => console.log(`Banning user: ${user.name}`),
    };

    const regularUser: RegularUser = {
      name: 'Charlie',
      email: 'charlie@example.com',
      viewContent: () => console.log('Viewing content...'),
    };

    const superUser: SuperUser = {
      name: 'Diana',
      email: 'diana@example.com',
      createUser: (user) => console.log(`SuperUser creating user: ${user.name}`),
      banUser: (user) => console.log(`SuperUser banning user: ${user.name}`),
    };

    this.userService.performAdminTask(admin, () => console.log('Admin task performed.'));
    this.userService.performAdminTask(regularUser, () => console.log("This won't run."));

    this.userService.moderateContent(moderator, 'content-001');
    this.userService.moderateContent(admin, 'content-002');

    this.userService.viewContentAsUser(regularUser);
    this.userService.viewContentAsUser(moderator);

    this.userService.superUserTask(superUser, () => console.log('SuperUser task performed.'));
  }
}
