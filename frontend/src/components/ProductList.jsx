const FALLBACK_IMAGE =
  'https://placehold.co/400x300/e2e8f0/64748b?text=No+Image';

export default function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="text-slate-500">
          No products yet. Click{' '}
          <span className="font-medium text-slate-700">+ Add Product</span> to
          get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {products.map((product) => (
              <tr
                key={product.id}
                className="transition hover:bg-slate-50/75"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image || FALLBACK_IMAGE}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 bg-slate-100 object-cover"
                    />
                    <span className="font-semibold text-slate-800">
                      {product.name}
                    </span>
                  </div>
                </td>

                <td className="max-w-xs px-4 py-3 text-slate-600">
                  <p className="line-clamp-2">{product.description}</p>
                </td>

                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <span className="inline-block rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                    {Number(product.price).toFixed(2)}
                  </span>
                </td>

                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(product)}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(product.id)}
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}