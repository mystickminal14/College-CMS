interface Props {
  src: string;
  /** The same photo at 480px wide, for phones and small tiles. */
  small: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
}

/** Lazy photo that lets the browser pick the smaller file where it is enough. */
const Photo = ({ src, small, ...props }: Props) => (
  <img src={src} srcSet={`${small} 480w, ${src} 900w`} loading="lazy" decoding="async" {...props} />
);

export default Photo;
