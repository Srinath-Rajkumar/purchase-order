import { Divider, Typography } from "antd";
import { useData } from "../context/DataContext";
const { Title, Text } = Typography;

function PurchaseOrderForm() {
  const { purchaseOrder } = useData();
  const calculateAmount = (quantity: number, unitPrice: number) =>
    quantity * unitPrice;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const subtotal = purchaseOrder.productDetails.reduce((total, product) => {
    return total + calculateAmount(product.quantity, product.unitPrice);
  }, 0);

  return (
    <>
      <div className="w-full text-center mt-10">
        <Title> Purchase Order</Title>
      </div>
      <Divider size="large" style={{ borderTop: "2px solid black" }} />
      <div className="flex w-full justify-between">
        <div>
          <Text className="block font-bold">Purchase Order Form :</Text>

          <Text className="font-bold pt-1">{purchaseOrder.senderName}</Text>
          <div className="text-sm">
            <p>{purchaseOrder.fromAddress.line1},</p>
            <p>
              {purchaseOrder.fromAddress.line2},{" "}
              {purchaseOrder.fromAddress.state}{" "}
              {purchaseOrder.fromAddress.pincode}
            </p>
          </div>
        </div>
        <div className="text-xs">
          <p>P.O.# PO - {purchaseOrder.poNumber}</p>
          <p>P.O Date : {purchaseOrder.poData}</p>
        </div>
      </div>
      <div className="mt-2.5">
        <Text className="block font-bold">Bill To :</Text>
        <Text className="font-bold pt-1">{purchaseOrder.senderName}</Text>
        <div className="text-sm">
          <p>{purchaseOrder.fromAddress.line1},</p>
          <p>
            {purchaseOrder.fromAddress.line2}, {purchaseOrder.fromAddress.state}{" "}
            {purchaseOrder.fromAddress.pincode}
          </p>
        </div>
      </div>
      <table className="w-full border-collapse  mt-5">
        <thead>
          <tr>
            <th className="table-header w-2/12 text-left">Product ID</th>
            <th className="table-header w-4/12">Description</th>
            <th className="table-header text-center">Quantity</th>
            <th className="table-header text-right">Unit Price</th>
            <th className="table-header text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {purchaseOrder.productDetails.map((product, index) => (
            <tr key={index}>
              <td className="table-cell">{product.productId}</td>
              <td className="table-cell">
                {product.description.modelName}{" "}
                {product.description.paint && (
                  <>
                    <br />
                    Paint : {product.description.paint}
                  </>
                )}
                {product.description.engine && (
                  <>
                    <br />
                    Engine : {product.description.engine}
                  </>
                )}
              </td>
              <td className="table-cell text-center">{product.quantity}</td>
              <td className="table-cell text-right">
                {formatCurrency(product.unitPrice)}
              </td>
              <td className="table-cell text-right">
                {formatCurrency(
                  calculateAmount(product.quantity, product.unitPrice)
                )}
              </td>
            </tr>
          ))}
          <tr>
            <td colSpan={3} className="table-cell-last"></td>
            <td className="table-cell-last">Sub Total</td>
            <td className="table-cell-last">{formatCurrency(subtotal)}</td>
          </tr>
          <tr>
            <td colSpan={3} className="table-cell-last"></td>
            <td className="table-cell-last ">Freight</td>
            <td className="table-cell-last ">$0.00</td>
          </tr>
          <tr className="border-b border-black ">
            <td colSpan={3} className="table-cell-last"></td>
            <td className="table-cell-last ">TT&L</td>
            <td className="table-cell-last ">$0.00</td>
          </tr>
        </tbody>
      </table>
      <div className="text-end mt-5">
        <p className="font-bold text-lg">
          Balance Due : {formatCurrency(subtotal)}
        </p>
      </div>
    </>
  );
}
export default PurchaseOrderForm;
