import { User, Admin, Moderator, RegularUser } from './user.types';

export function isAdmin(user: User): user is Admin {
  return 'createUser' in user;
}

export function isModerator(user: User): user is Moderator {
  return 'banUser' in user;
}

export function isRegularUser(user: User): user is RegularUser {
  return 'viewContent' in user;
}
