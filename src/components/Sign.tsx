import { Divider } from "antd";

function Sign() {
  return (
    <>
      <div className="flex gap-2.5 mb-2.5">
        <div className="w-6/12">
          <p className="font-bold text-sm mb-2">Dealer Comments</p>
          <div className="min-h-40 min-w-full border-2 border-gray-300">
            
          </div>
          <div>
            <Divider className="border-b !mb-0"></Divider>
            <p className="text-xs text-center">Salesperson Signature</p>
          </div>
        </div>
        <div  className="w-6/12 ">
          <p className="font-bold text-sm mb-2">Customer Terms</p>
          <div className="min-h-40 min-w-full border-2 border-gray-300 text-[10px] p-2.5 font-medium bg-blue-100 overflow-hidden">
            <p>**Price inclusive xxxx terms</p>
            <p>* Late payment will accrue 11% daily interest</p>
            <p>* No cancellations once payment in full is received</p>
          </div>
          <div>
            <Divider className="border-b !mb-0"></Divider>
            <p className="text-xs text-center">Customer Signature</p>
          </div>
        </div>
      </div>
      <div className="text-[10px]">
        <p>
          You as the customer understand that this agreement (including the
          terms on page 2) is an offer to purchase the vehicle described which
          will become a binding contract once the you have signed it. This
          document represents the complete agreement between you and the dealer
          regardless of any other oral, written, or prior agreements or
          representations. However, if you are buying a used vehicle, the
          information you see on the window form for this vehicle is part of the
          contract and the information on the window form overrides any contrary
          provision in the contract.
        </p>
        <p className="py-2.5 font-bold">
          Iowa law requires us to give you the following notice: You understand
          that liability insurance coverage which would protect you under the
          Iowa Motor Vehicle and Safety Responsibility Act IS NOT INCLUDED in
          your purchase of this motor vehicle.
        </p>
        <p>
          By signing the contract, you are certifying that you are at least 18
          years old (if there are two buyers, that at least one of you is 18
          years old), that you have read this contract, all pages, and agree to
          its terms, and that you have received a copy of it.
        </p>
      </div>
      <Divider className="!border-gray-400" />
    </>
  );
}
export default Sign;
