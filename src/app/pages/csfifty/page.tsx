import CSfifty from "@/app/components/Csfifty";
import Footer from "@/app/components/Footer";
import TopNavBar from "@/app/components/TopNavBar";
export default function Csfifty(){
    return (
        <div>
            <TopNavBar />
            <CSfifty />
            <Footer />
        </div>
    );
}