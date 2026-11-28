import assets from "@/data/assets.json";
import { formatCurrency } from "@/lib/utils";

export default function AssetsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Asset Registry</h1>
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Code</th>
              <th className="p-4">Name</th>
              <th className="p-4">Type</th>
              <th className="p-4">Status</th>
              <th className="p-4">Cost</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id} className="border-t">
                <td className="p-4">{asset.assetCode}</td>
                <td className="p-4">{asset.name}</td>
                <td className="p-4">{asset.type}</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                    {asset.status}
                  </span>
                </td>
                <td className="p-4">{formatCurrency(asset.purchaseCost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}