"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { updateOrderStatus } from "@/lib/actions";
import { Loader2 } from "lucide-react";

interface OrderItem {
  id: string;
  item_name: string;
  item_price: number;
  quantity: number;
  category: string;
}

interface Order {
  id: string;
  table_number: string;
  status: "pending" | "preparing" | "ready" | "served" | "cancelled";
  total_amount: number;
  notes: string | null;
  created_at: string;
  order_items: OrderItem[];
}

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  preparing: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  ready: "bg-green-500/20 text-green-400 border-green-500/30",
  served: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
};

const STATUS_FLOW: Record<string, string | null> = {
  pending: "preparing",
  preparing: "ready",
  ready: "served",
  served: null,
};

export default function OrderBoard({
  filterStatuses,
  filterCategories,
  title,
}: {
  filterStatuses?: string[];
  filterCategories?: string[];
  title: string;
}) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    const supabase = createClient();
    let query = supabase
      .from("orders")
      .select("*, order_items(*)")
      .order("created_at", { ascending: true });

    if (filterStatuses) {
      query = query.in("status", filterStatuses);
    }

    const { data } = await query;
    setOrders((data as Order[]) || []);
    setLoading(false);
  }, [filterStatuses]);

  useEffect(() => {
    fetchOrders();

    const supabase = createClient();
    const channel = supabase
      .channel("orders-board")
      .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, () => {
        fetchOrders();
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "order_items" }, () => {
        fetchOrders();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchOrders]);

  async function handleAdvance(order: Order) {
    const next = STATUS_FLOW[order.status];
    if (!next) return;
    setUpdating(order.id);
    await updateOrderStatus(order.id, next);
    setUpdating(null);
  }

  async function handleCancel(order: Order) {
    setUpdating(order.id);
    await updateOrderStatus(order.id, "cancelled");
    setUpdating(null);
  }

  const visibleOrders = orders
    .map((o) => {
      if (!filterCategories) return o;
      const items = o.order_items.filter((i) => filterCategories.includes(i.category));
      return items.length ? { ...o, order_items: items } : null;
    })
    .filter((o): o is Order => o !== null);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-[#c39c4b]">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="font-serif text-2xl text-[#c39c4b] mb-4">{title}</h1>

      {visibleOrders.length === 0 ? (
        <p className="text-[#e8d9b5]/40 text-sm py-12 text-center">No orders right now.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleOrders.map((order) => (
            <div
              key={order.id}
              className="bg-[#0f0a02] border border-[#c39c4b]/20 rounded-lg p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg text-[#e8d9b5] font-semibold">
                  Table {order.table_number}
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded-full border uppercase tracking-wide ${STATUS_COLORS[order.status]}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="space-y-1">
                {order.order_items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-[#e8d9b5]/80">
                      {item.quantity}× {item.item_name}
                    </span>
                    <span className="text-[#c39c4b]/60">
                      {(item.item_price * item.quantity).toFixed(0)} ETB
                    </span>
                  </div>
                ))}
              </div>

              {order.notes && (
                <p className="text-xs text-[#e8d9b5]/40 italic border-t border-[#c39c4b]/10 pt-2">
                  Note: {order.notes}
                </p>
              )}

              <div className="flex justify-between items-center border-t border-[#c39c4b]/10 pt-2">
                <span className="text-[#e8d9b5]/40 text-xs">
                  {new Date(order.created_at).toLocaleTimeString()}
                </span>
                <span className="font-bold text-[#c39c4b]">
                  {Number(order.total_amount).toFixed(0)} ETB
                </span>
              </div>

              {order.status !== "served" && order.status !== "cancelled" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAdvance(order)}
                    disabled={updating === order.id}
                    className="flex-1 bg-[#c39c4b] text-[#060308] py-2 rounded-md text-sm font-semibold hover:bg-[#d4ad5c] transition-colors disabled:opacity-50"
                  >
                    {updating === order.id ? (
                      <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                    ) : (
                      `Mark ${STATUS_FLOW[order.status]}`
                    )}
                  </button>
                  <button
                    onClick={() => handleCancel(order)}
                    disabled={updating === order.id}
                    className="px-3 py-2 text-red-400/70 hover:text-red-400 hover:bg-red-400/10 rounded-md text-sm transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
