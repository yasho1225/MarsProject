import { email, links } from './content.js';

/** Links that leave the site open in a new tab and say so. */
export const Out = ({ href, children, className }) => <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span className="sr"> (opens in a new tab)</span></a>;
export const Form = ({ children, href }) => <Out href={href} className="button">{children}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M3.5 2H10v6.5" /></svg></Out>;
export const Mail = () => <a href={links.email}>{email}</a>;
