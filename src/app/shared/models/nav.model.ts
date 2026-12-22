export interface NavItem {
  label: string;
  fragment?: string;
  children?: NavItem[];
  path?: string;
}

export interface LinkGroup {
  title: string;
  links: NavItem[];
}
