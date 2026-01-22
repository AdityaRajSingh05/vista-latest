import { FiEdit2, FiTrash2, FiAlertCircle } from 'react-icons/fi';

function PolicyList({ policies, onEdit, onDelete, loading }) {
    if (loading) {
        return (
            <div className="bg-card rounded-lg p-8 text-center shadow-sm">
                <p className="text-muted-foreground">Loading policies...</p>
            </div>
        );
    }

    if (!policies || policies.length === 0) {
        return (
            <div className="bg-card rounded-lg p-8 text-center shadow-sm">
                <p className="text-muted-foreground">No policies found.</p>
            </div>
        );
    }

    const getStatusColor = (status) => {
        return status === 'Active'
            ? 'text-green-600'
            : 'text-gray-600';
    };

    const getPolicyTypeColor = (type) => {
        const colors = {
            'Retention': 'text-blue-600',
            'Data Masking': 'text-purple-600',
            'Access Control': 'text-orange-600'
        };
        return colors[type] || 'text-gray-600';
    };

    // Always show actions column
    const hasActions = true;

    return (
        <div className="bg-card rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <table className="data-table" role="table" aria-label="Governance Policies">
                    <thead>
                        <tr>
                            <th scope="col" className="col-id">Policy ID</th>
                            <th scope="col" className="col-name">Name</th>
                            <th scope="col" className="col-type">Type</th>
                            <th scope="col" className="col-status">Status</th>
                            <th scope="col" className="col-count">Datasets</th>
                            <th scope="col" className="col-count">Violations</th>
                            <th scope="col" className="col-date">Last Reviewed</th>
                        </tr>
                    </thead>
                    <tbody>
                        {policies.map((policy) => (
                            <tr key={policy.id}>
                                <td className="font-medium col-id">{policy.policyId}</td>
                                <td className="col-name">{policy.name}</td>
                                <td className="col-type">
                                    <span className={`font-medium ${getPolicyTypeColor(policy.policyType)}`}>
                                        {policy.policyType}
                                    </span>
                                </td>
                                <td className="col-status">
                                    <span className={`font-medium ${getStatusColor(policy.status)}`}>
                                        {policy.status}
                                    </span>
                                </td>
                                <td className="col-count">{policy.datasets?.length || (policy.dataset_id ? 1 : 0)}</td>
                                <td className="col-count">
                                    {policy.violations > 0 ? (
                                        <span className="inline-flex items-center gap-1 text-red-600">
                                            <FiAlertCircle size={14} />
                                            {policy.violations}
                                        </span>
                                    ) : (
                                        <span className="text-green-600">0</span>
                                    )}
                                </td>
                                <td className="col-date">{new Date(policy.lastReviewed).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default PolicyList;

