<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Orders/Index', [
            'orders' => Order::with(['guest', 'room'])
                ->withCount('items')
                ->latest('ordered_at')
                ->get()
                ->map(fn (Order $o) => [
                    'id' => $o->id,
                    'guest' => $o->guest?->full_name,
                    'room' => $o->room?->number,
                    'status' => $o->status,
                    'total' => (float) $o->total,
                    'items_count' => $o->items_count,
                    'ordered_at' => $o->ordered_at?->format('d.m.Y H:i'),
                ]),
            'statuses' => Order::STATUSES,
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load(['guest', 'room', 'items']);

        return Inertia::render('Admin/Orders/Show', [
            'order' => [
                'id' => $order->id,
                'guest' => $order->guest?->full_name,
                'room' => $order->room ? $order->room->number.' – '.$order->room->name : null,
                'status' => $order->status,
                'total' => (float) $order->total,
                'currency' => $order->currency,
                'note' => $order->note,
                'ordered_at' => $order->ordered_at?->format('d.m.Y H:i'),
                'items' => $order->items->map(fn ($it) => [
                    'name' => $it->name,
                    'unit_price' => (float) $it->unit_price,
                    'quantity' => $it->quantity,
                    'line_total' => (float) $it->line_total,
                ]),
            ],
            'statuses' => Order::STATUSES,
        ]);
    }

    public function update(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', 'in:'.implode(',', Order::STATUSES)],
            'note' => ['nullable', 'string'],
        ]);

        $order->update($data);

        return back()->with('success', 'Objednávka byla aktualizována.');
    }

    public function destroy(Order $order): RedirectResponse
    {
        $order->delete();

        return redirect()->route('admin.orders.index')->with('success', 'Objednávka byla smazána.');
    }
}
