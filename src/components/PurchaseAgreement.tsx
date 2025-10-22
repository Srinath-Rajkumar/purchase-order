import { useData } from "../context/DataContext";

function PurchaseAgreement() {
  const { aggrement, agreementTradeIn } = useData();

  return (
    <>
      <div className="text-center text-2xl font-bold">
        <p>Purchase Agreement/Invoice</p>
      </div>
      <div className="text-[10px] flex mt-2.5 gap-3">
        <div id="without-trade-in" className="max-w-6/12">
          <div>
            <p>
              {" "}
              By signing the contract, you are certifying that you are at least
              18 years old (if there are two buyers, that at least one of you is
              18 years old), that you have read this contract, all pages, and
              agree to its terms, and that you have received a copy of it.
            </p>
            {aggrement.agreementRules.map((rule, index) => (
              <div key={index} className="mt-2.5">
                <p className="font-bold pb-2.5">
                  {rule.ruleNumber}. {rule.title}
                </p>
                <p>{rule.ruleDescription}</p>
              </div>
            ))}
          </div>
        </div>
        <div id="with-trade-in" className="max-w-6/12 border border-gray-400">
          <div className="p-3">
            <p className="text-xs font-bold mb-2.5">IF YOU HAVE A TRADE-IN:</p>
            <p>
              If you are trading another vehicle as part of the price of the
              vehicle purchased, you agree to the following additional terms.
            </p>
          </div>
          <div className="p-3">
            <div className="mt-2.5">
              {agreementTradeIn.agreementRules.map((rule, index) => (
                <div key={index} className="mt-2.5">
                  <p className="font-bold pb-2.5">
                    {rule.ruleNumber}. {rule.title}
                  </p>
                  <p>{rule.ruleDescription}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PurchaseAgreement;
