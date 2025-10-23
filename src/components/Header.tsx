import { useData } from "../context/DataContext";

function Header() {
  const { company } = useData();

  return (
    <>
      <div className="pt-10 w-full flex justify-between">
        <div className="w-24 h-24 pl-2.5">
          <img
            src={company.logo}
            className="w-full h-full object-contain"
          ></img>
        </div>

        <div>
          <p className="font-bold">{company.companyName}</p>
          <p className="font-normal text-sm"> {company.address.line1}</p>
          <p className="font-normal text-sm">
            {company.address.line2}, {company.address.state}{" "}
            {company.address.pincode}
          </p>
        </div>
      </div>
    </>
  );
}
export default Header;
