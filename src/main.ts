interface Admin {
  name: string;
  email: string;
  createUser(user: User): void;
}

interface Moderator {
  name: string;
  email: string;
  banUser(user: User): void;
}

interface RegularUser {
  name: string;
  email: string;
  viewContent(): void;
}

type User = Admin | Moderator | RegularUser;

type SuperUser = Admin & Moderator;

function isAdmin(user: User): user is Admin {
  return 'createUser' in user;
}

function isModerator(user: User): user is Moderator {
  return 'banUser' in user;
}

function isRegularUser(user: User): user is RegularUser {
  return 'viewContent' in user;
}

function performAdminTask(user: User, task: () => void): void {
  if (isAdmin(user)) {
    task();
  } else {
    console.error('Access denied: user is not an Admin.');
  }
}

function moderateContent(user: User, contentId: string): void {
  if (isModerator(user)) {
    console.log(`Banning content with ID: ${contentId}`);
  } else {
    console.error('Access denied: user is not a Moderator.');
  }
}

function viewContentAsUser(user: User): void {
  if (isRegularUser(user)) {
    user.viewContent();
  } else {
    console.error('Access denied: user is not a RegularUser.');
  }
}

function superUserTask(user: SuperUser, task: () => void): void {
  console.log(`SuperUser ${user.name} is performing a task.`);
  task();
}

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

performAdminTask(admin, () => console.log('Admin task performed.'));
performAdminTask(regularUser, () => console.log("This won't run."));

moderateContent(moderator, 'content-001');
moderateContent(admin, 'content-002');

viewContentAsUser(regularUser);
viewContentAsUser(moderator);

superUserTask(superUser, () => console.log('SuperUser task performed.'));
