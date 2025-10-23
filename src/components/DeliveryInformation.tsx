import { Divider } from "antd";
import { useData } from "../context/DataContext";
function DeliveryInformation() {
  const { purchaseOrder } = useData();
  return (
    <>
      <div>
        <p className="text-sm font-bold">Delivery Information</p>
      </div>
      <Divider size="large" className="!border-t-2 !border-black/50 !mt-0" />
      {purchaseOrder.productDetails.map((product, index) => (
        <div className="text-xs font-bold" key={index}>
          <p>
            {" "}
            Item #{index + 1}: {product.year} {product.description.modelName}{" "}
            (Total : {product.quantity} units)
          </p>
          <table className="border-collapse w-full mb-10 ">
            <thead className="table-header">
              <tr>
                <th className="text-left pl-2.5 text-xs py-2">Qty</th>
                <th className="text-left text-xs py-1">Expected Delivery</th>
                <th className="text-left text-xs py-1">Delivery Address</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="table-cell-no-border border-l pl-2.5">
                  {product.quantity}
                </td>
                <td className="table-cell-no-border">
                  {product.expectedDeliveryDate !== null
                    ? product.expectedDeliveryDate
                    : "-"}
                </td>
                <td className="table-cell-no-border border-r flex gap-1">
                  <span className="font-bold">
                    {product.deliveryAddress.line1}
                  </span>
                  -<span>{product.deliveryAddress.line2},</span>
                  <span>{product.deliveryAddress.state},</span>
                  <span>{product.deliveryAddress.pincode}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ))}
    </>
  );
}
export default DeliveryInformation;
