"use client";

import { useState } from "react";
import {
  seedMenuItems,
  toggleMenuItemAvailability,
  updateMenuItemPrice,
  createMenuItem,
  deleteMenuItem,
} from "@/lib/actions";
import { Loader2, Plus, Trash2, X } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  group_type: "food" | "drinks";
  description: string | null;
  is_available: boolean;
}

export default function MenuManagementClient({ initialItems }: { initialItems: MenuItem[] }) {
  const [items, setItems] = useState(initialItems);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: 0,
    category: "",
    group_type: "food" as "food" | "drinks",
    description: "",
  });

  async function handleSeed() {
    setSeeding(true);
    const res = await seedMenuItems();
    setSeeding(false);
    setSeedMessage(res.success ? res.message || "Done" : res.error || "Failed");
    if (res.success) window.location.reload();
  }

  async function handleToggle(id: string, current: boolean) {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, is_available: !current } : i))
    );
    await toggleMenuItemAvailability(id, !current);
  }

  async function handlePriceChange(id: string, price: number) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, price } : i)));
    await updateMenuItemPrice(id, price);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this menu item?")) return;
    setItems((prev) => prev.filter((i) => i.id !== id));
    await deleteMenuItem(id);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const res = await createMenuItem(form);
    if (res.success) window.location.reload();
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleSeed}
          disabled={seeding}
          className="flex items-center gap-2 bg-[#c39c4b] text-[#060308] px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#d4ad5c] transition-colors disabled:opacity-60"
        >
          {seeding && <Loader2 className="w-4 h-4 animate-spin" />}
          Seed Menu
        </button>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-[#c39c4b]/10 border border-[#c39c4b]/30 text-[#c39c4b] px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#c39c4b]/20 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>

      {seedMessage && <p className="text-[#e8d9b5]/50 text-sm mb-4">{seedMessage}</p>}

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-4 mb-6 grid sm:grid-cols-2 gap-3"
        >
          <div className="sm:col-span-2 flex justify-between items-center">
            <h3 className="text-[#c39c4b] font-semibold text-sm">New Menu Item</h3>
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
          <input
            type="number"
            required
            placeholder="Price (ETB)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <input
            required
            placeholder="Category key (e.g. traditional)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <select
            value={form.group_type}
            onChange={(e) => setForm({ ...form, group_type: e.target.value as "food" | "drinks" })}
            className="bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          >
            <option value="food">Food</option>
            <option value="drinks">Drinks</option>
          </select>
          <textarea
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="sm:col-span-2 bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-3 py-2 text-sm text-[#e8d9b5]"
          />
          <button
            type="submit"
            className="sm:col-span-2 bg-[#c39c4b] text-[#060308] py-2 rounded-md text-sm font-semibold hover:bg-[#d4ad5c] transition-colors"
          >
            Add Item
          </button>
        </form>
      )}

      <div className="space-y-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-[#0f0a02] border border-[#c39c4b]/15 rounded-md p-3 flex items-center justify-between gap-3"
          >
            <div className="flex-1">
              <p className="text-[#e8d9b5] text-sm font-medium">{item.name}</p>
              <p className="text-[#e8d9b5]/40 text-xs">
                {item.group_type} · {item.category}
              </p>
            </div>
            <input
              type="number"
              defaultValue={item.price}
              onBlur={(e) => handlePriceChange(item.id, Number(e.target.value))}
              className="w-20 bg-[#060308] border border-[#c39c4b]/30 rounded-sm px-2 py-1 text-sm text-[#c39c4b] text-right"
            />
            <button
              onClick={() => handleToggle(item.id, item.is_available)}
              className={`text-xs px-2 py-1 rounded-full border whitespace-nowrap ${
                item.is_available
                  ? "bg-green-500/10 text-green-400 border-green-500/30"
                  : "bg-gray-500/10 text-gray-400 border-gray-500/30"
              }`}
            >
              {item.is_available ? "Available" : "Hidden"}
            </button>
            <button
              onClick={() => handleDelete(item.id)}
              className="p-1.5 text-[#e8d9b5]/30 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-[#e8d9b5]/40 text-sm py-8 text-center">
            No menu items yet — click &quot;Seed Menu&quot; to populate from the built-in catalogue.
          </p>
        )}
      </div>
    </div>
  );
}
