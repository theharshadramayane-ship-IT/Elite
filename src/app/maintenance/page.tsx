import maintenance from "@/data/maintenance.json";

export default function MaintenancePage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Maintenance Schedule</h1>
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Task ID</th>
              <th className="p-4">Asset ID</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Scheduled Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {maintenance.map((task) => (
              <tr key={task.id} className="border-t">
                <td className="p-4">MNT-{task.id}</td>
                <td className="p-4">{task.assetId}</td>
                <td className="p-4">{task.priority}</td>
                <td className="p-4">{task.scheduledDate}</td>
                <td className="p-4">{task.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}