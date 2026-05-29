<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MenuCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MenuCategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/MenuCategories/Index', [
            'categories' => MenuCategory::withCount('items')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (MenuCategory $c) => [
                    'id' => $c->id,
                    'name' => $c->name,
                    'description' => $c->description,
                    'sort_order' => $c->sort_order,
                    'is_active' => $c->is_active,
                    'items_count' => $c->items_count,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/MenuCategories/Form');
    }

    public function store(Request $request): RedirectResponse
    {
        MenuCategory::create($this->validated($request));

        return redirect()->route('admin.menu-categories.index')->with('success', 'Kategorie jídelníčku byla vytvořena.');
    }

    public function edit(MenuCategory $menuCategory): Response
    {
        return Inertia::render('Admin/MenuCategories/Form', [
            'category' => $menuCategory->only(['id', 'name', 'description', 'sort_order', 'is_active']),
        ]);
    }

    public function update(Request $request, MenuCategory $menuCategory): RedirectResponse
    {
        $menuCategory->update($this->validated($request));

        return redirect()->route('admin.menu-categories.index')->with('success', 'Kategorie jídelníčku byla upravena.');
    }

    public function destroy(MenuCategory $menuCategory): RedirectResponse
    {
        $menuCategory->delete();

        return redirect()->route('admin.menu-categories.index')->with('success', 'Kategorie jídelníčku byla smazána.');
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'sort_order' => ['required', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);
    }
}
