import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

/** An image that is requested about one screen before it is seen. Browsers' own lazy loading starts much earlier. */
export function Pic(props: ImgHTMLAttributes<HTMLImageElement>) {
  const el = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { io.disconnect(); setNear(true); } }, { rootMargin: '700px 200px' });
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  const { src, srcSet, ...rest } = props;
  return <img {...rest} ref={el} src={near ? src : undefined} srcSet={near ? srcSet : undefined} />;
}
