import Header from "@/app/_components/Header";
import "@/app/_styles/globals.css";
import {Josefin_Sans} from "next/font/google";
import {ReservationProvider} from "./_components/ReservationContext";

const josefinSans = Josefin_Sans({subsets: ["latin"], dispaly: "swap"});

export const metadata = {
  title: {
    template: "%s | The Wild Oasis",
    default: "Welcome | The Wild Oasis",
  },
  description: "Where nature's beauty and comfort blend seamlessly.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body
        className={`${josefinSans.className} bg-primary-950 text-primary-100 min-h-screen flex flex-col relative`}
      >
        <Header />
        <div className="flex-1 px-8 py-12 grid">
          <main className="max-w-7xl mx-auto  w-full">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>
      </body>
    </html>
  );
}
