export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  link: string;
  stackLabel: string;
  year: string;
}

export interface SocialLinks {
  instagram: string;
  github: string;
  linkedin: string;
  email: string;
}

export interface CurrentFocusItem {
  label: string;
  value: string;
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface AspirationPillar {
  index: string;
  title: string;
  description: string;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  studies: string;
  locationShort: string;
  email: string;
  profilePhotos: {
    primary: string;
  };
  shortBio: string;
  social: SocialLinks;
}
