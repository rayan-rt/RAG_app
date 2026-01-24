interface User {
  name?: string;
  email: string;
  password?: string;
  grokAPIKey?: string;
  cohereAPIKey?: string;
}

interface NavItem {
  to: string;
  label: string;
}

export { type User, type NavItem };
