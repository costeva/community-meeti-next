import Header from "@/components/ui/Header";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
    <Header />
    {children}
    </>
  )
    
}
