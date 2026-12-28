import { org } from './content';

/** The address, with a preferred line break before the @ so it never splits in the middle of a word. */
export function Email() {
  const [name, host] = org.email.split('@');
  return <>{name}<wbr />@{host}</>;
}
