import "./App.css";
import Header from "./components/Header";
import PurchaseOrderForm from "./components/PurchaseOrderForm";
import { DataContext } from "./context/DataContext";
import DeliveryInformation from "./components/DeliveryInformation";
import Sign from "./components/Sign";
import PurchaseAgreement from "./components/PurchaseAgreement";

function App() {
  return (
    <>
      <DataContext>
        <div className="bg-black/70 min-w-screen h-full">
          <div className="bg-white max-w-[794px] mx-auto px-5">
            <Header />
            <PurchaseOrderForm />
            <DeliveryInformation/>
            <Sign/>
            <PurchaseAgreement/>
          </div>
        </div>
      </DataContext>
    </>
  );
}

export default App;
