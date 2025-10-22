
import { useData } from "../context/DataContext";

function Header() {
  const { company } = useData();

  return (
    <>
      <div id="logo-address" className="pt-10 w-full flex justify-between">
        <div id="logo" className="w-24 h-24 pl-2.5">
          <img
            src={company.logo}
            className="w-full h-full object-contain"
          ></img>
        </div>

        <div id="address">
          <p className="font-bold" id="company-name">
            {company.companyName}
          </p>
          <p className="font-normal text-sm" id="address-line1">
            {" "}
            {company.address.line1}
          </p>
          <p className="font-normal text-sm" id="address-line2-pincode-city">
            {company.address.line2}, {company.address.state}{" "}
            {company.address.pincode}
          </p>
        </div>
      </div>
    </>
  );
}
export default Header;
