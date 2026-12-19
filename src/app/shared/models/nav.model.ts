export interface NavItem {
  label: string;
  fragment?: string;
  children?: NavItem[];
}

export interface LinkGroup {
  title: string;
  links: NavItem[];
}
