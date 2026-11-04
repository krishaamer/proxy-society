import RootFrame, { rootMetadata, rootViewport } from "../localization/RootFrame";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function Layout({children}:{children:React.ReactNode}) {
  return <RootFrame locale="en">{children}</RootFrame>;
}
