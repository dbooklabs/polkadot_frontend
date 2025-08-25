import { ImgHTMLAttributes, HTMLAttributes } from "react";
import dbookLogo from "../../../public/nomo-logo-black.png";

interface CompanyLogoProps {
  // Container props
  containerProps?: Omit<HTMLAttributes<HTMLDivElement>, "className"> & {
    className?: string;
  };

  // Image props
  imageProps?: Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    "src" | "alt" | "className"
  > & {
    className?: string;
    src?: string;
    alt?: string;
  };
}

export default function CompanyLogo({
  containerProps = {},
  imageProps = {},
}: CompanyLogoProps) {
  const {
    className: containerClassName = "flex items-center gap-2.5",
    ...restContainerProps
  } = containerProps;

  const {
    className: imageClassName = "h-6 w-16",
    src = dbookLogo,
    alt = "Dbook Logo",
    ...restImageProps
  } = imageProps;

  return (
    <div className={containerClassName} {...restContainerProps}>
      <img src={src} alt={alt} className={imageClassName} {...restImageProps} />
    </div>
  );
}
