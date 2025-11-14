import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="mt-32 py-10">
      <div className="container text-center text-metadata">
        <span>
          <Link href="/">Thinking Machines Lab</Link> © 2025
        </span>
        <span className="mx-2.5" aria-hidden="true">
          ·
        </span>
        <span>
          <Link href="/legal/terms">Terms of service</Link>
        </span>
        <span className="mx-2.5" aria-hidden="true">
          ·
        </span>
        <span>
          <Link href="/legal/privacy">Privacy notice</Link>
        </span>
      </div>
    </footer>
  );
};

export default Footer;