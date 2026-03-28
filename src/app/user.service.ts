import { Injectable } from '@angular/core';
import { User, SuperUser } from './user.types';
import { isAdmin, isModerator, isRegularUser } from './user.guards';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  performAdminTask(user: User, task: () => void): void {
    if (isAdmin(user)) {
      task();
    } else {
      console.error('Access denied: user is not an Admin.');
    }
  }

  moderateContent(user: User, contentId: string): void {
    if (isModerator(user)) {
      console.log(`Banning content with ID: ${contentId}`);
      user.banUser({
        name: contentId,
        email: '',
        banUser: () => {},
      });
    } else {
      console.error('Access denied: user is not a Moderator.');
    }
  }

  viewContentAsUser(user: User): void {
    if (isRegularUser(user)) {
      user.viewContent();
    } else {
      console.error('Access denied: user is not a RegularUser.');
    }
  }

  superUserTask(user: SuperUser, task: () => void): void {
    console.log(`SuperUser ${user.name} is performing a task.`);
    task();
  }
}
