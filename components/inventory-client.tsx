"use client";

import { useState } from "react";
import { createInventoryItem, adjustStock, deleteInventoryItem } from "@/lib/actions";
import { Plus, Trash2, X } from "lucide-react";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  current_stock: number;
  min_stock_level: number;
  cost_per_unit: number;
  supplier: string | null;
  is_active: boolean;
}

export default function InventoryClient({ initialItems }: { initialItems: InventoryItem[] }) {
  const [items, setItems] = useState(initialItems.filter((i) => i.is_active));
  const [showAdd, setShowAdd] = useState(false);
  const [adjusting, setAdjusting] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    category: "ingredient" as const,
    unit: "kg",
    current_stock: 0,
    min_stock_level: 0,
    cost_per_unit: 0,
    supplier: "",
  });

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const res = await createInventoryItem(form);
    if (res.success) {
      window.location.reload();
    }
  }

  async function handleAdjust(id: string, delta: number, type: "in" | "out") {
    setAdjusting(id);
    await adjustStock(id, Math.abs(delta), type);
    setAdjusting(null);
    window.location.reload();
  }

  async function handleDelete(id: string) {
    if (!confirm("Remove this item from inventory?")) return;
    await deleteInventoryItem(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div>
      <button
        onClick={() => setShowAdd(true)}
        className="mb-4 flex items-center gap-2 bg-[#c39c4b] text-[#060308] px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#d4ad5c] transition-colors"
      >
        <Plus className="w-4 h-4" /> Add Item
      </button>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-4 mb-6 grid sm:grid-cols-2 gap-3"
        >
          <div className="sm:col-span-2 flex justify-between items-center">
            <h3 className="text-[#c39c4b] font-semibold text-sm">New Inventory Item</h3>
            <button type="button" onClick={() => setShowAdd(false)}>
              <X className="w-4 h-4 text-[#e8d9b5]/40" />
            </button>
          </div>
          <input
            required
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as never })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          >
            <option value="ingredient">Ingredient</option>
            <option value="beverage">Beverage</option>
            <option value="supply">Supply</option>
            <option value="packaging">Packaging</option>
          </select>
          <input
            placeholder="Unit (kg, pcs, L)"
            value={form.unit}
            onChange={(e) => setForm({ ...form, unit: e.target.value })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <input
            type="number"
            placeholder="Starting stock"
            value={form.current_stock}
            onChange={(e) => setForm({ ...form, current_stock: Number(e.target.value) })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <input
            type="number"
            placeholder="Min stock level"
            value={form.min_stock_level}
            onChange={(e) => setForm({ ...form, min_stock_level: Number(e.target.value) })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <input
            type="number"
            placeholder="Cost per unit (ETB)"
            value={form.cost_per_unit}
            onChange={(e) => setForm({ ...form, cost_per_unit: Number(e.target.value) })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <input
            placeholder="Supplier (optional)"
            value={form.supplier}
            onChange={(e) => setForm({ ...form, supplier: e.target.value })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <button
            type="submit"
            className="sm:col-span-2 bg-[#c39c4b] text-[#060308] py-2 rounded-md text-sm font-semibold hover:bg-[#d4ad5c] transition-colors"
          >
            Add Item
          </button>
        </form>
      )}

      <div className="space-y-2">
        {items.map((item) => {
          const isLow = Number(item.current_stock) < Number(item.min_stock_level);
          return (
            <div
              key={item.id}
              className={`bg-[#0f0a02] border rounded-lg p-3 flex items-center justify-between gap-3 ${
                isLow ? "border-red-500/40" : "border-[#c39c4b]/20"
              }`}
            >
              <div>
                <p className="text-[#e8d9b5] text-sm font-medium">{item.name}</p>
                <p className="text-[#e8d9b5]/40 text-xs">
                  {item.current_stock} {item.unit} · min {item.min_stock_level} · {item.category}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  disabled={adjusting === item.id}
                  onClick={() => handleAdjust(item.id, 1, "in")}
                  className="px-2 py-1 text-xs bg-green-500/10 text-green-400 rounded hover:bg-green-500/20 transition-colors"
                >
                  +1
                </button>
                <button
                  disabled={adjusting === item.id}
                  onClick={() => handleAdjust(item.id, 1, "out")}
                  className="px-2 py-1 text-xs bg-red-500/10 text-red-400 rounded hover:bg-red-500/20 transition-colors"
                >
                  −1
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 text-[#e8d9b5]/30 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <p className="text-[#e8d9b5]/40 text-sm py-8 text-center">No inventory items yet.</p>
        )}
      </div>
    </div>
  );
}
