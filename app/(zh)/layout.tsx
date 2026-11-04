import RootFrame, { rootMetadata, rootViewport } from "../localization/RootFrame";

export const metadata = rootMetadata("zh-TW");
export const viewport = rootViewport;

export default function Layout({children}:{children:React.ReactNode}) {
  return <RootFrame locale="zh-TW">{children}</RootFrame>;
}
